export interface FieldValidation {
  field: string;
  validate(input: any): string | null;
}