import { RegisterPage } from '@/presentation/pages/Register';
import { ValidationComposite } from '@/presentation/validation/ValidationComposite';
import { RequiredFieldValidation } from '@/validation/validators/RequiredFieldValidation';
import { EmailFieldValidation } from '@/validation/validators/EmailFieldValidation';
import { MinLengthValidation } from '@/validation/validators/MinLengthValidation';
import { CompareFieldsValidation } from '@/validation/validators/CompareFieldsValidation';
import { RemoteRegistration } from '@/data/usecases/RemoteRegistration';
import type { HttpPostClient } from '@/data/protocols/http/HttpPostClient';

export function makeRegister(httpClient: HttpPostClient) {
  const validation = new ValidationComposite([
    new RequiredFieldValidation('name'),
    new RequiredFieldValidation('email'),
    new EmailFieldValidation('email'),
    new RequiredFieldValidation('password'),
    new MinLengthValidation('password', 6),
    new RequiredFieldValidation('passwordConfirmation'),
    new CompareFieldsValidation('passwordConfirmation', 'password'),
  ]);

  const register = new RemoteRegistration('/register', httpClient);
  return <RegisterPage register={register} validation={validation} />;
}
