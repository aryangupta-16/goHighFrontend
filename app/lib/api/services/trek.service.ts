import { apiClient } from '../client';
import type { TrekResponseDto, RequestTrekDto } from '@/app/lib/api/types';

export const trekService = {
  // Get all treks (public)
  getAllTreks: async (): Promise<TrekResponseDto[]> => {
    const response = await apiClient.get<TrekResponseDto[]>('/trek');
    return response.data;
  },

  // Get trek by ID (public)
  getTrekById: async (id: string): Promise<TrekResponseDto> => {
    const response = await apiClient.get<TrekResponseDto>(`/trek/${id}`);
    return response.data;
  },

  // Request a new trek (authenticated)
  requestTrek: async (data: RequestTrekDto): Promise<TrekResponseDto> => {
    const response = await apiClient.post<TrekResponseDto>('/trek/request', data);
    return response.data;
  },
};
