export type AuthenticationParams = {
  email: string;
  password: string;
};

export type AccountModel = {
  accessToken: string;
  name: string;
};

export interface Authentication {
  auth(params: AuthenticationParams): Promise<AccountModel>;
}