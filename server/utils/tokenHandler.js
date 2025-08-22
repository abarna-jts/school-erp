import jwt from 'jsonwebtoken';

export const generateToken = (payload, expiresIn = '7d') => {
    const secret = process.env.JWT_SECRET || 'secret_key';
    return jwt.sign(payload, secret, { expiresIn });
};
