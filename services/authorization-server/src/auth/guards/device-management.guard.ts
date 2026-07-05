import { Injectable, CanActivate, ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { TokenService } from '../services/token.service';

/**
 * 🔒 Device Management Guard
 *
 * Accepts ONLY a valid device-management token (5-minute, scope:
 * 'device-management', issued by TokenService.generateDeviceManagementToken
 * after a DEVICE_LIMIT_REACHED response). A normal access token has no
 * `scope` claim and is rejected here; conversely JwtStrategy rejects any
 * token that DOES carry a `scope` claim, so this token cannot be reused on
 * normal authenticated routes either — isolation holds in both directions.
 */
@Injectable()
export class DeviceManagementGuard implements CanActivate {
  constructor(private tokenService: TokenService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const authHeader: string | undefined = request.headers['authorization'];

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('Missing device management token');
    }

    const token = authHeader.slice('Bearer '.length);
    const payload = await this.tokenService.verifyToken(token);

    if (!payload || payload.scope !== 'device-management' || !payload.userId) {
      throw new UnauthorizedException('Invalid or expired device management token');
    }

    request.deviceManagementUser = { userId: payload.userId };
    return true;
  }
}
