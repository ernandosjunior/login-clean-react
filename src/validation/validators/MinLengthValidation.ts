import type { FieldValidation } from '../protocols/field-validation';

export class MinLengthValidation implements FieldValidation {
  constructor(public readonly field: string, private readonly length: number) {}
  validate(input: any): string | null {
    const v = String(input?.[this.field] ?? '');
    return v.length < this.length ? `Mínimo de ${this.length} caracteres` : null;
  }
}
