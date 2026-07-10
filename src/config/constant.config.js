/**
 * Get base url
 * @readonly
 */
module.exports.baseUrl = (path = null) => {
  let url = `${process.env.BASE_URL}:${process.env.PORT}`
  if (process.env.ENV !== 'production') {
    url = `${process.env.BASE_URL}:${process.env.PORT}`
  }
  return url + (path ? `/${path}` : '')
}

/**
 * Enum platform type
 * @readonly
 * @enum
 */
module.exports.PLATFORM = Object.freeze({
  ANDROID: 'Android',
  IOS: 'iOS'
})

module.exports.APP_VERSION_STATUS = Object.freeze({
  FORCE_UPDATE: 2,
  OPTIONAL_UPDATE: 1,
  NO_UPDATE: 0
})
