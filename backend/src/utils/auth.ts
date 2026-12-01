
import { type NextFunction, type Request, type Response } from "express";
import jwt from "jsonwebtoken";

export type RuoloUtente = 'amministratore' | 'veterinario' | 'guardiano' | 'tecnico';

export interface User{
    email: string;
    username: string; 
    ruolo: RuoloUtente;
}

const JWT_SECRET = process.env.JWT_SECRET || 'unisafari_secret_key_2026';
const COOKIE_NAME = 'unisafari-access-token';

export const setUser = (req: Request, res: Response, user: User) => {
  const accessToken = jwt.sign(user, JWT_SECRET, { expiresIn: '1 day' });
  res.cookie(COOKIE_NAME, accessToken, {
    maxAge: 86400000,
    httpOnly: true,
    sameSite: 'lax',
  });
};

export const getUser = (req: Request, res: Response): User | null => {
  const accessToken = req.cookies?.[COOKIE_NAME];
  if (!accessToken) return null;
  try {
    return jwt.verify(accessToken, JWT_SECRET) as User;
  } catch {
    return null;
  }
};

export const unsetUser = (req: Request, res: Response) => {
  res.clearCookie(COOKIE_NAME);
};

// Middleware: blocca se non loggato (401)
export const requireAuth = (req: Request, res: Response, next: NextFunction) => {
  const user = getUser(req, res);
  if (!user) {
    res.status(401).json({ error: 'Autenticazione richiesta.' });
    return;
  }
  next();
};

// Middleware: blocca se il ruolo non è tra quelli ammessi (403)
export const requireRole = (...allowedRoles: RuoloUtente[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = getUser(req, res);
    if (!user) {
      res.status(401).json({ error: 'Autenticazione richiesta.' });
      return;
    }
    if (!allowedRoles.includes(user.ruolo)) {
      res.status(403).json({ error: 'Non hai i permessi per eseguire questa operazione.' });
      return;
    }
    next();
  };
};