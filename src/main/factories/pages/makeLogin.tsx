import { Login } from '@/presentation/pages/Login';
import { ValidationComposite } from '@/presentation/validation/ValidationComposite';
import { RequiredFieldValidation } from '@/validation/validators/RequiredFieldValidation';
import { EmailFieldValidation } from '@/validation/validators/EmailFieldValidation';
import { RemoteAuthentication } from '@/data/usecases/RemoteAuthentication';
import type { HttpPostClient } from '@/data/protocols/http/HttpPostClient';

export function makeLogin(httpClient: HttpPostClient) {
  // Validation (injeção por composição)
  const validation = new ValidationComposite([
    new RequiredFieldValidation('email'),
    new EmailFieldValidation('email'),
    new RequiredFieldValidation('password'),
  ]);

  // Data + Infra: RemoteAuthentication usa HttpClient (implementado por Axios)
  const authentication = new RemoteAuthentication('/login', httpClient);

  return <Login validation={validation} authentication={authentication} />;
}