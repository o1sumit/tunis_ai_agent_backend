const Joi = require('joi')

const createContactDto = Joi.object({
  group_id: Joi.number().integer().required(),
  name: Joi.string().max(255).required(),
  phone_number: Joi.string().max(20).optional(),
  email: Joi.string().email().optional(),
  notes: Joi.string().optional()
})

const updateContactDto = Joi.object({
  name: Joi.string().max(255).optional(),
  phone_number: Joi.string().max(20).optional(),
  email: Joi.string().email().optional(),
  notes: Joi.string().optional(),
  is_active: Joi.boolean().optional()
})

module.exports = {
  createContactDto,
  updateContactDto
}
