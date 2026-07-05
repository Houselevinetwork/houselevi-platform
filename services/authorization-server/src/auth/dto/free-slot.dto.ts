import { IsString, IsNotEmpty } from 'class-validator';

export class FreeSlotDto {
  @IsString()
  @IsNotEmpty()
  deviceId: string;
}
