import { apiClient } from '../client'

export interface ContactFormData {
  name?: string
  email?: string
  phone?: string
  message: string
}

export interface ContactResponse {
  success: boolean
  message: string
}

export const contactService = {
  // Submit contact form
  submitContact: async (data: ContactFormData): Promise<ContactResponse> => {
    const response = await apiClient.post<ContactResponse>(
      '/contact',
      data,
    )
    return response.data
  },
}
