export interface ApiErrorResponse {
  message: string;
  statusCode: number;
}

export interface ApiListResponse<T> {
  data: T[];
  total: number;
}

export interface ApiItemResponse<T> {
  data: T;
}
