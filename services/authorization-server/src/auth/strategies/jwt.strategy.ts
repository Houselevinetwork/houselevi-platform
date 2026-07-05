// backend/src/user-and-monetization/auth/strategies/jwt.strategy.ts - FIXED
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { UserService } from '../../user/user.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private userService: UserService) {
    if (!process.env.JWT_SECRET) {
      throw new Error(
        'JWT_SECRET is not set. Refusing to start without a configured JWT secret.',
      );
    }

    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET,
    });
  }

  async validate(payload: any) {
    // Reject narrowly-scoped tokens (e.g. the device-management token) here.
    // Normal access tokens never carry a `scope` claim, so any token that
    // does is not a normal access token and must not authenticate normal routes.
    if (payload.scope) {
      throw new UnauthorizedException('Invalid token scope');
    }

    // Find user in database to verify they still exist and are active
    const user = await this.userService.findById(payload.userId || payload.sub);

    if (!user || !user.isActive) {
      throw new UnauthorizedException('User not found or inactive');
    }

    // ✅ CRITICAL FIX: Use roleId from JWT payload, NOT from database
    // The JWT already contains the correct roleId as a string
    // Fetching from database might give us a populated object or ObjectId
    
    return {
      userId: user._id.toString(),
      email: user.email,
      roleId: payload.roleId,  // ✅ FIXED: Use from JWT, not from database
      isPremium: user.isPremium || false,
      subscriptionStatus: user.subscriptionStatus || 'free',
      deviceId: payload.deviceId || null,
      sessionId: payload.sessionId || null,
      hasDeviceId: !!payload.deviceId,
      hasSessionId: !!payload.sessionId,
    };
  }
}