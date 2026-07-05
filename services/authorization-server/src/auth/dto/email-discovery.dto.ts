/**
 * Email Discovery DTO
 */

import { IsEmail, IsNotEmpty } from 'class-validator';
import { Transform } from 'class-transformer';

export class EmailDiscoveryDto {
  @IsEmail({ allow_utf8_local_part: false })
  @IsNotEmpty()
  @Transform(({ value }) => (typeof value === 'string' ? value.trim().toLowerCase() : value))
  email: string;
}
