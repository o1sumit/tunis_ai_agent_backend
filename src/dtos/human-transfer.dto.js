const Joi = require('joi')

const createHumanTransferDto = Joi.object({
  workspace_id: Joi.number().integer().required(),
  agent_name: Joi.string().max(255).required(),
  phone_number: Joi.string().max(20).required(),
  label_role: Joi.string().max(100).optional()
})

const updateHumanTransferDto = Joi.object({
  agent_name: Joi.string().max(255).optional(),
  phone_number: Joi.string().max(20).optional(),
  label_role: Joi.string().max(100).optional(),
  is_active: Joi.boolean().optional()
})

module.exports = {
  createHumanTransferDto,
  updateHumanTransferDto
}
