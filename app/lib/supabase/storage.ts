import { supabase } from './client'

const OFFERING_BUCKET_NAME =
  process.env.NEXT_PUBLIC_OFFERING_BUCKET_NAME || 'offering-images'
const TREK_BUCKET_NAME =
  process.env.NEXT_PUBLIC_TREK_BUCKET_NAME || 'trek-images'
const COMMUNITY_BUCKET_NAME =
  process.env.NEXT_PUBLIC_COMMUNITY_BUCKET_NAME || 'community-images'

export type UploadType = 'offering' | 'trek' | 'community'

export interface UploadImageOptions {
  file: File
  trekId: string
  offeringId: string
  uploadType?: UploadType
}

export interface UploadImageResult {
  url: string
  path: string
  error?: string
}

/**
 * Sanitize filename to remove special characters
 */
function sanitizeFilename(filename: string): string {
  return filename
    .replace(/[^a-zA-Z0-9.-]/g, '_')
    .replace(/_+/g, '_')
    .toLowerCase()
}

/**
 * Get bucket name based on upload type
 */
function getBucketName(uploadType: UploadType = 'offering'): string {
  if (uploadType === 'trek') return TREK_BUCKET_NAME
  if (uploadType === 'community') return COMMUNITY_BUCKET_NAME
  return OFFERING_BUCKET_NAME
}

/**
 * Upload an image to Supabase Storage
 * Path structure: {trekId}/{offeringId}/{timestamp}-{filename}
 */
export async function uploadImageToSupabase({
  file,
  trekId,
  offeringId,
  uploadType = 'offering',
}: UploadImageOptions): Promise<UploadImageResult> {
  try {
    const bucketName = getBucketName(uploadType)

    // Create a unique filename with timestamp
    const timestamp = Date.now()
    const sanitizedName = sanitizeFilename(file.name)
    const fileName = `${timestamp}-${sanitizedName}`
    const filePath = `${trekId}/${offeringId}/${fileName}`

    // Upload the file
    const { data, error } = await supabase.storage
      .from(bucketName)
      .upload(filePath, file, {
        cacheControl: '3600',
        upsert: false,
      })

    if (error) {
      console.error('Supabase upload error:', error)
      return {
        url: '',
        path: filePath,
        error: error.message,
      }
    }

    // Get public URL
    const {
      data: { publicUrl },
    } = supabase.storage.from(bucketName).getPublicUrl(data.path)

    return {
      url: publicUrl,
      path: data.path,
    }
  } catch (error) {
    console.error('Upload error:', error)
    return {
      url: '',
      path: '',
      error: error instanceof Error ? error.message : 'Upload failed',
    }
  }
}

/**
 * Upload multiple images to Supabase
 */
export async function uploadMultipleImages(
  files: UploadImageOptions[],
  onProgress?: (current: number, total: number) => void,
): Promise<UploadImageResult[]> {
  const results: UploadImageResult[] = []

  for (let i = 0; i < files.length; i++) {
    const result = await uploadImageToSupabase(files[i])
    results.push(result)
    onProgress?.(i + 1, files.length)
  }

  return results
}

/**
 * Delete an image from Supabase Storage
 */
export async function deleteImageFromSupabase(
  path: string,
  uploadType: UploadType = 'offering',
): Promise<{ success: boolean; error?: string }> {
  try {
    const bucketName = getBucketName(uploadType)
    const { error } = await supabase.storage.from(bucketName).remove([path])

    if (error) {
      console.error('Supabase delete error:', error)
      return { success: false, error: error.message }
    }

    return { success: true }
  } catch (error) {
    console.error('Delete error:', error)
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Delete failed',
    }
  }
}
