export interface Job {
  id: string;
  state: string;
  progress: number;
}

export interface EmailJobData {
  to: string;
  subject: string;
  body: string;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
}
