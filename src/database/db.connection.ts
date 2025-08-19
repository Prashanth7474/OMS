import * as dotenv from 'dotenv'
import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'

dotenv.config()

const pool = new Pool({
    host : process.env.pg_host,
    user : process.env.pg_user,
    port : process.env.pg_port,
    password : process.env.pg_password,
    database : process.env.dbName
})

export const db = drizzle(pool)