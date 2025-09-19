export interface Person {
  id: number;
  unique_face_id: string;
  gender: string;
  age: number;
  first_seen: string;
  last_seen: string;
  session_id: string;
}

export interface Analytics {
  id: number;
  session_id: string;
  male_count: number;
  female_count: number;
  total_count: number;
  created_at: string;
}

export interface ApiResponse<T> {
  data: T[];
  total: number;
  success: boolean;
}