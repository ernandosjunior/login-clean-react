export type RegisterParams = { name: string; email: string; password: string };

export interface Register {
  create(params: RegisterParams): Promise<void>;
}
