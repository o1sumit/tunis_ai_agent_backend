const path = require('path')
const fs = require('fs')
const { baseUrl } = require('../config/constant.config.js')
const db = require('../models/index.js')
const User = db.User

exports.SuccessResponceHandle = (statusCode, message, data, meta) => {
  return {
    status: true,
    message: message,
    data: data,
    meta: meta
  }
}

exports.logo = () => {
  return baseUrl('icons/AppLogo.png')
}

exports.randomNumberGenerator = (givenLength = 4) => {
  const characters = '123456789'
  const length = givenLength
  let randomStr = ''

  for (let i = 0; i < length; i++) {
    const randomNum = Math.floor(Math.random() * characters.length)
    randomStr += characters[randomNum]
  }
  return randomStr
}

exports.unlinkFile = (filepath) => {
  const deletFilePath = path.join(`${__dirname}/../../public/${filepath}`)
  if (fs.existsSync(deletFilePath)) {
    fs.unlinkSync(deletFilePath)
  }
  return
}

exports.randomStringGenerator = (givenLength = 70) => {
  const characters =
    givenLength > 10
      ? 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
      : '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'

  const length = givenLength
  let randomStr = ''

  for (let i = 0; i < length; i++) {
    const randomNum = Math.floor(Math.random() * characters.length)
    randomStr += characters[randomNum]
  }
  return randomStr
}
