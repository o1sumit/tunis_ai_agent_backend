const expressJoiValidation = require('express-joi-validation')

const validator = expressJoiValidation.createValidator({
  passError: true
})

module.exports = validator
