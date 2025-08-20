import type { Authentication, AuthenticationParams, AccountModel } from '@/domain/usecases/Authentication';
import { type HttpPostClient, HttpStatusCode } from '@/data/protocols/http/HttpPostClient';

export class RemoteAuthentication implements Authentication {
  constructor(
    private readonly url: string,
    private readonly httpPostClient: HttpPostClient<AccountModel, AuthenticationParams>,
  ) {}

  async auth(params: AuthenticationParams): Promise<AccountModel> {
    const httpResponse = await this.httpPostClient.post({ url: this.url, body: params });

    switch (httpResponse.statusCode) {
      case HttpStatusCode.ok:
        return httpResponse.body as AccountModel;
      case HttpStatusCode.unauthorized:
        throw new Error('Credenciais inválidas');
      default:
        throw new Error('Erro inesperado');
    }
  }
}