export interface ICryptService {
  hash(plain: string): Promise<string>;
  compare(plain: string, hash: string): Promise<boolean>;
}

export interface IJwtService {
  sign(payload: object): string;
}
