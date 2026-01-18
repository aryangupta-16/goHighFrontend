// Trek Types
export type TrekStatus = "pending" | "approved" | "rejected" | "suspended";
export type TrekDifficulty = "easy" | "moderate" | "hard" | "expert";

export interface TrekResponseDto {
  id: string;
  title: string;
  location: string;
  duration: string;
  difficulty: TrekDifficulty;
  description: string;
  altitude: number;
  mainImage: string;
  status: TrekStatus;
  createdAt: string;
  updatedAt: string;
}

export interface RequestTrekDto {
  title: string;
  location: string;
  duration: string;
  difficulty: TrekDifficulty;
  description: string;
  altitude: number;
  mainImage: string;
}

export interface AdminUpdateTrekDto {
  title?: string;
  location?: string;
  duration?: string;
  difficulty?: TrekDifficulty;
  description?: string;
  altitude?: number;
  mainImage?: string;
}

export interface UpdateTrekStatusDto {
  status: TrekStatus;
  rejectionReason?: string;
}
