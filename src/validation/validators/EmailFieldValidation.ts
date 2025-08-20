import type { FieldValidation } from '../protocols/field-validation';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export class EmailFieldValidation implements FieldValidation {
  constructor(public readonly field: string) {}

  validate(input: any): string | null {
    const value = input?.[this.field];
    if (!value) return null; // deixa Required validar ausência
    return emailRegex.test(String(value).toLowerCase()) ? null : 'E-mail inválido';
  }
}