import { IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { Transform } from 'class-transformer';

export class SignupRequestDto {
  @IsEmail({ allow_utf8_local_part: false })
  @IsNotEmpty()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim().toLowerCase() : value))
  email: string;

  // Origin the user started signup from (e.g. https://patientzero.houselevi.com),
  // so the verification email can send them back there. Re-validated server-side
  // against the houselevi.com allowlist -- never trust this beyond that.
  @IsOptional()
  @IsString()
  returnTo?: string;
}