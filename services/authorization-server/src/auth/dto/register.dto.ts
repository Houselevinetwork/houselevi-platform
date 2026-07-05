import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MinLength,
  IsOptional,
  IsMongoId,
  ValidateNested,
} from 'class-validator';
import { Type, Transform } from 'class-transformer';
import { DeviceInfoDto } from './device-info.dto';

export class RegisterDto {
  @IsNotEmpty()
  @IsString()
  @MinLength(2)
  firstName: string;

  @IsNotEmpty()
  @IsString()
  @MinLength(2)
  lastName: string;

  @IsNotEmpty()
  @IsEmail({ allow_utf8_local_part: false })
  @Transform(({ value }) => (typeof value === 'string' ? value.trim().toLowerCase() : value))
  email: string;

  @IsOptional()
  @IsMongoId()
  roleId?: string;

  // 🔐 NETFLIX-GRADE: Device tracking
  // ✅ This will be injected by auth.controller.ts using DeviceFingerprintHelper
  @IsOptional()
  @ValidateNested()
  @Type(() => DeviceInfoDto)
  deviceInfo?: DeviceInfoDto;
}