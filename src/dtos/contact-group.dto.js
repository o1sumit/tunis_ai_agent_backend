const Joi = require('joi')

const createContactGroupDto = Joi.object({
  workspace_id: Joi.number().integer().required(),
  name: Joi.string().max(255).required()
})

const updateContactGroupDto = Joi.object({
  name: Joi.string().max(255).optional(),
  is_active: Joi.boolean().optional()
})

module.exports = {
  createContactGroupDto,
  updateContactGroupDto
}
