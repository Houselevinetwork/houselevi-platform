/**
 * OTP Request DTO
 */

import { IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { Transform } from 'class-transformer';

export class OtpRequestDto {
  @IsEmail({ allow_utf8_local_part: false })
  @IsNotEmpty()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim().toLowerCase() : value))
  email: string;

  @IsOptional()
  @IsString()
  purpose?: string; // 'login' | 'signup' | 'verify_email'
}
