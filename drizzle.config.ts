import { defineConfig } from 'drizzle-kit'
export default defineConfig({
    dialect : "postgresql",
    out: "./drizzle",
    schema: './src/database/schemas/*',
    dbCredentials:{
        url:`${process.env.dbUrl}`
    }
})