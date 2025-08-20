import type { FieldValidation } from '../protocols/field-validation';

export class CompareFieldsValidation implements FieldValidation {
  constructor(public readonly field: string, private readonly fieldToCompare: string) {}
  validate(input: any): string | null {
    return input?.[this.field] === input?.[this.fieldToCompare] ? null : 'Valores não conferem';
  }
}
