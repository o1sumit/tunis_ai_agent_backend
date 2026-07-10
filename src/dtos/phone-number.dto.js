const Joi = require('joi')

const createPhoneNumberDto = Joi.object({
  workspace_id: Joi.number().integer().required(),
  phone_number: Joi.string().max(20).required(),
  friendly_label: Joi.string().max(255).optional(),
  provider: Joi.string().valid('twilio', 'vapi', 'telnyx').required(),
  region_country: Joi.string().max(100).optional(),
  linked_agent_id: Joi.number().integer().optional(),
  provider_credentials: Joi.object().required()
})

const updatePhoneNumberDto = Joi.object({
  friendly_label: Joi.string().max(255).optional(),
  region_country: Joi.string().max(100).optional(),
  linked_agent_id: Joi.number().integer().optional(),
  is_active: Joi.boolean().optional(),
  provider_credentials: Joi.object().optional()
})

module.exports = {
  createPhoneNumberDto,
  updatePhoneNumberDto
}
