import { Request, Response, NextFunction } from 'express';
import { getUserFromToken } from '@services/authService';
import { fail } from '@utils/response';

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  // Determine client type
  const clientType = req.header('x-client-type');
  let token: string | undefined;
  if (clientType && clientType.toLowerCase() === 'mobile') {
    // For mobile, get token from Authorization header
    const authHeader = req.header('Authorization');
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.substring(7);
    }
  } else {
    console.log('Using web client type >>> ');
    // For web (default), get token from cookie
    token = req.cookies?.token;
    console.log('Token from cookie:', token);
  }
  if (!token) {
    return res.status(401).json(fail('No token provided'));
  }
  const payload = getUserFromToken(token);
  if (!payload) {
    return res.status(401).json(fail('Invalid or expired token'));
  }
  // Attach user info to request
  (req as any).user = payload;
  next();
}
