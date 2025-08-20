export enum HttpStatusCode {
  ok = 200,
  badRequest = 400,
  unauthorized = 401,
  serverError = 500,
}

export type HttpResponse<T = any> = {
  statusCode: HttpStatusCode | number;
  body?: T;
};

export interface HttpPostClient<R = any, B = any> {
  post(params: { url: string; body?: B }): Promise<HttpResponse<R>>;
}