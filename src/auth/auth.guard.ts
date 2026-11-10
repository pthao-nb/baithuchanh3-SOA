
import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
  ServiceUnavailableException,
} from '@nestjs/common';

@Injectable()
export class AuthGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<{
      headers: { authorization?: string };
    }>();

    const authorization = request.headers.authorization;

    if (!authorization) {
      throw new UnauthorizedException('Bạn chưa cung cấp token');
    }

    try {
      const response = await fetch('http://localhost:3000/auth', {
        method: 'GET',
        headers: {
          Authorization: authorization,
        },
      });

      if (!response.ok) {
        throw new UnauthorizedException('Token không hợp lệ hoặc đã hết hạn');
      }

      return true;
    } catch (error) {
      if (error instanceof UnauthorizedException) {
        throw error;
      }

      throw new ServiceUnavailableException(
        'Không thể kết nối đến Auth Service',
      );
    }
  }
}
