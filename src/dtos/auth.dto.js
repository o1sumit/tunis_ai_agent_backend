const Joi = require('joi')

const registerDto = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  password: Joi.string().required(),
  company_name: Joi.string().required()
})

const loginDto = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
})

module.exports = {
  registerDto,
  loginDto
}
