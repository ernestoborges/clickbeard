import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-jwt';

type JwtPayload = {
  sub: string;
  email: string;
  roles: string[];
};

const jwtFromAuthHeader = (req: {
  headers?: { authorization?: string | string[] };
}): string | null => {
  const authorizationHeader = req.headers?.authorization;
  const authorization = Array.isArray(authorizationHeader)
    ? authorizationHeader[0]
    : authorizationHeader;

  if (!authorization) {
    return null;
  }

  const [type, token] = authorization.trim().split(/\s+/);
  if (!type || !token || type.toLowerCase() !== 'bearer') {
    return null;
  }

  return token;
};

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(configService: ConfigService) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call
    super({
      jwtFromRequest: jwtFromAuthHeader,
      ignoreExpiration: false,
      secretOrKey: configService.get<string>('JWT_SECRET') || 'segredo',
    });
  }

  validate(payload: JwtPayload) {
    return {
      userId: payload.sub,
      email: payload.email,
      roles: payload.roles || [],
    };
  }
}
