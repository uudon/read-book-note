import jwt from 'jsonwebtoken'
import type { JwtPayload } from '../types'

const SECRET = process.env.JWT_SECRET || 'your-secret-key'
const EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d'

export const generateToken = (payload: JwtPayload): string => {
  return jwt.sign(payload, SECRET, { expiresIn: EXPIRES_IN })
}

export const verifyToken = (token: string): JwtPayload | null => {
  try {
    return jwt.verify(token, SECRET) as JwtPayload
  } catch (error) {
    return null
  }
}
