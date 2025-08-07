export interface ApiResponse<T = any> {
  error: boolean;
  message: string;
  data?: T;
}

export function success<T = any>(data: T, message = 'Success'): ApiResponse<T> {
  return {
    error: false,
    message,
    data,
  };
}

export function fail(message = 'Error', data?: any): ApiResponse {
  return {
    error: true,
    message,
    ...(data !== undefined && { data }),
  };
}
