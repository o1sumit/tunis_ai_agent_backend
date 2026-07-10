module.exports = {
  DB_DIALECT: process.env.DB_DIALECT || 'postgres',
  DB_HOST: process.env.DB_HOST || 'localhost',
  DB_PORT: parseInt(process.env.DB_PORT) || 5432,
  DB_USERNAME: process.env.DB_USERNAME || 'postgres',
  DB_PASSWORD: process.env.DB_PASSWORD || 'krn@24',
  DB_NAME: process.env.DB_NAME || 'Tunis_ai_agent',
  IS_DB_SECURE: process.env.IS_DB_SECURE || false
}
