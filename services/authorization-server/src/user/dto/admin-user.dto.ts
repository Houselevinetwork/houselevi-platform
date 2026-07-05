import {
  IsEmail,
  IsString,
  IsOptional,
  IsBoolean,
  IsMongoId,
  MinLength,
} from 'class-validator';
import { Transform } from 'class-transformer';

export class AdminCreateUserDto {
  @IsOptional()
  @IsString()
  firstName?: string;

  @IsOptional()
  @IsString()
  lastName?: string;

  @IsEmail({ allow_utf8_local_part: false })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim().toLowerCase() : value))
  email: string;

  @IsMongoId()
  roleId: string;
}

export class AdminUpdateUserDto {
  @IsOptional()
  @IsString()
  @MinLength(1)
  firstName?: string;

  @IsOptional()
  @IsString()
  @MinLength(1)
  lastName?: string;

  @IsOptional()
  @IsMongoId()
  roleId?: string;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;

  @IsOptional()
  @IsBoolean()
  isPremium?: boolean;
}
