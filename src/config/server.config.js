module.exports = {
  NODE_ENV: process.env.NODE_ENV || 'local',
  PORT: process.env.PORT || 5000,
  BASE_URL: process.env.BASE_URL || 'http://localhost',
  IS_SECURE: process.env.isSSLEnable === 'true',
  SSL_CERT_BASE_PATH: process.env.SSL_CERT_BASE_PATH
}
