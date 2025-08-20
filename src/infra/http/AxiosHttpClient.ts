import api from './axios/api';
import { type HttpPostClient, type HttpResponse, HttpStatusCode } from '@/data/protocols/http/HttpPostClient';

export class AxiosHttpClient implements HttpPostClient<any, any> {
  async post({ url, body }: { url: string; body?: any }): Promise<HttpResponse<any>> {
    try {
      const res = await api.post(url, body);
      return { statusCode: HttpStatusCode.ok, body: res.data };
    } catch (error: any) {
      const status = error?.response?.status ?? HttpStatusCode.serverError;
      return { statusCode: status, body: error?.response?.data };
    }
  }
}