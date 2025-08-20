import type { FieldValidation } from '../protocols/field-validation';

export class RequiredFieldValidation implements FieldValidation {
  constructor(public readonly field: string) {}

  validate(input: any): string | null {
    const value = input?.[this.field];
    if (value === undefined || value === null || String(value).trim() === '') {
      return 'Campo obrigatório';
    }
    return null;
  }
}