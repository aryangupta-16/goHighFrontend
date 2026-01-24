import { apiClient } from "../client";
import type {
  CreateOfferingImageDto,
  OfferingImageResponseDto,
  OfferingImageFilters,
  OfferingImagesPaginatedResponse,
} from "@/app/lib/api/types";

export const offeringImageService = {
  // Operator endpoints
  uploadImage: async (
    data: CreateOfferingImageDto,
  ): Promise<OfferingImageResponseDto> => {
    const response = await apiClient.post<OfferingImageResponseDto>(
      "/offering-image",
      data,
    );
    return response.data;
  },

  getMyImages: async (
    params?: OfferingImageFilters,
  ): Promise<OfferingImagesPaginatedResponse> => {
    const response =
      await apiClient.get<OfferingImagesPaginatedResponse>(
        "/offering-image/my-images",
        { params },
      );
    return response.data;
  },

  deleteImage: async (id: string): Promise<void> => {
    await apiClient.delete(`/offering-image/${id}`);
  },

  // Public endpoints
  getImagesByTrek: async (
    trekId: string,
    params?: OfferingImageFilters,
  ): Promise<OfferingImagesPaginatedResponse> => {
    const response =
      await apiClient.get<OfferingImagesPaginatedResponse>(
        `/offering-image/trek/${trekId}`,
        { params },
      );
    return response.data;
  },

  getImagesByOffering: async (
    offeringId: string,
    params?: OfferingImageFilters,
  ): Promise<OfferingImagesPaginatedResponse> => {
    const response =
      await apiClient.get<OfferingImagesPaginatedResponse>(
        `/offering-image/offering/${offeringId}`,
        { params },
      );
    return response.data;
  },

  // Admin endpoints
  adminUploadImage: async (
    data: CreateOfferingImageDto,
  ): Promise<OfferingImageResponseDto> => {
    const response = await apiClient.post<OfferingImageResponseDto>(
      "/offering-image/admin",
      data,
    );
    return response.data;
  },

  adminGetAllImages: async (
    params?: OfferingImageFilters,
  ): Promise<OfferingImagesPaginatedResponse> => {
    const response =
      await apiClient.get<OfferingImagesPaginatedResponse>(
        "/offering-image/admin/all",
        { params },
      );
    return response.data;
  },

  adminDeleteImage: async (id: string): Promise<void> => {
    await apiClient.delete(`/offering-image/admin/${id}`);
  },
};
