module.exports = {
  SECRET: process.env.JWT_SECRET || 'firstruleoffightclub',
  REFRESH_TOKEN_SECRET_KEY:
    process.env.REFRESH_TOKEN_SECRET_KEY || 'donottalkaboutfightclub',
  EXPIRES_IN: 86400, // 24 hours
  REFRESH_TOKEN_EXPIRES_IN: 604800 // 7 days
}
