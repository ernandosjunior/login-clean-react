import type { Validation } from '../../presentation/protocols/validation';
import type { FieldValidation } from '../../validation/protocols/field-validation';

// Adapter: implementa o contrato de Presentation e compõe validators (camada Validation)
export class ValidationComposite implements Validation {
  constructor(private readonly validators: FieldValidation[]) {}

  validate(fieldName: string, input: any): string | null {
    const fieldValidators = this.validators.filter(v => v.field === fieldName);
    for (const v of fieldValidators) {
      const error = v.validate(input);
      if (error) return error;
    }
    return null;
  }
}