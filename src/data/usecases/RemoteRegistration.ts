import type { Register, RegisterParams } from '@/domain/usecases/Register';
import { type HttpPostClient, HttpStatusCode } from '@/data/protocols/http/HttpPostClient';

export class RemoteRegistration implements Register {
  constructor(
    private readonly url: string,
    private readonly httpPostClient: HttpPostClient<void, RegisterParams>,
  ) {}

  async create(params: RegisterParams): Promise<void> {
    const httpResponse = await this.httpPostClient.post({ url: this.url, body: params });
    if (httpResponse.statusCode !== HttpStatusCode.ok) {
      throw new Error('Não foi possível concluir o registro');
    }
  }
}
