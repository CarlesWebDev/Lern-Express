import { config } from "dotenv";

config({ path: `.env` });
export const { 
    PORT,  MONGO_URI, DATABASE_NAME,
    JWT_SECRET, JWT_EXPIRES_IN,
} = process.env;

