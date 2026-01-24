import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { offeringImageService } from "@/app/lib/api/services";
import type {
  CreateOfferingImageDto,
  OfferingImageFilters,
} from "@/app/lib/api/types";
import { useUIStore } from "@/app/lib/store";

// Operator hooks
export const useUploadOfferingImage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: offeringImageService.uploadImage,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["offeringImages"] });
    },
  });
};

export const useMyOfferingImages = (params?: OfferingImageFilters) => {
  return useQuery({
    queryKey: ["offeringImages", "my", params],
    queryFn: () => offeringImageService.getMyImages(params),
  });
};

export const useDeleteOfferingImage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: offeringImageService.deleteImage,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["offeringImages"] });
    },
  });
};

// Public hooks
export const useTrekImages = (
  trekId: string,
  params?: Omit<OfferingImageFilters, "trekId">,
) => {
  return useQuery({
    queryKey: ["offeringImages", "trek", trekId, params],
    queryFn: () => offeringImageService.getImagesByTrek(trekId, params),
    enabled: !!trekId,
  });
};

export const useOfferingImages = (
  offeringId: string,
  params?: Omit<OfferingImageFilters, "offeringId">,
) => {
  return useQuery({
    queryKey: ["offeringImages", "offering", offeringId, params],
    queryFn: () => offeringImageService.getImagesByOffering(offeringId, params),
    enabled: !!offeringId,
  });
};

// Admin hooks
export const useAdminAllOfferingImages = (params?: OfferingImageFilters) => {
  return useQuery({
    queryKey: ["offeringImages", "admin", "all", params],
    queryFn: () => offeringImageService.adminGetAllImages(params),
  });
};

export const useAdminUploadOfferingImage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: offeringImageService.adminUploadImage,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["offeringImages"] });
    },
  });
};

export const useAdminDeleteOfferingImage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: offeringImageService.adminDeleteImage,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["offeringImages"] });
    },
  });
};
