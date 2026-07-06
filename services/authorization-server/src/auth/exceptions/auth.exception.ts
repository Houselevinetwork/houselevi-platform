import { HttpException, HttpStatus } from '@nestjs/common';
import { AuthErrorCode } from '../constants/auth-error-code.enum';

/**
 * Standard auth error shape: adds a stable `code` alongside the human
 * message, on top of the usual Nest {statusCode, error, message} envelope.
 */
export class AuthException extends HttpException {
  constructor(
    code: AuthErrorCode,
    message: string,
    status: HttpStatus = HttpStatus.BAD_REQUEST,
  ) {
    super({ statusCode: status, error: HttpStatus[status], code, message }, status);
  }
}

export interface DeviceSummary {
  id: string;
  // Fingerprint hash — what POST /auth/devices/free-slot's {deviceId} body
  // must contain (DeviceService.findOwned matches on this, not on `id`/_id).
  deviceId: string;
  deviceName: string | undefined;
  platform: string | undefined;
  lastActiveAt: Date | null | undefined;
}

/**
 * Thrown when OTP verification succeeds but the account already has
 * DEVICE_LIMIT active devices. Carries everything the client needs to let
 * the user free up a slot without re-entering the OTP.
 */
export class DeviceLimitReachedException extends HttpException {
  constructor(devices: DeviceSummary[], deviceManagementToken: string) {
    super(
      {
        statusCode: HttpStatus.CONFLICT,
        error: 'Conflict',
        code: AuthErrorCode.DEVICE_LIMIT_REACHED,
        message:
          'You have reached the maximum number of signed-in devices. Choose a device to sign out to continue.',
        devices,
        deviceManagementToken,
      },
      HttpStatus.CONFLICT,
    );
  }
}
