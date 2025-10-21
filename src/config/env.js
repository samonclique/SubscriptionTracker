import { config } from 'dotenv';

config({ path: `.env.${process.env.NODE_ENV || 'development'}.local` });

export const {MONGO_URI, PORT, JWT_SECRE, JWT_EXPIRES_IN, SALT_ROUNDS} = process.env;