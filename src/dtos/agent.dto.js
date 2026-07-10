const Joi = require('joi')

const createAgentDto = Joi.object({
  workspace_id: Joi.number().integer().required(),
  name: Joi.string().max(255).required(),
  template: Joi.string().max(100).optional(),
  voice: Joi.string().max(100).required(),
  language: Joi.string().max(50).optional(),
  speaking_speed: Joi.number().precision(1).min(0.5).max(2.0).optional(),
  opening_greeting: Joi.string().optional(),
  system_prompt: Joi.string().optional(),
  end_call_prompt: Joi.string().optional(),
  max_call_duration: Joi.number().integer().min(1).optional(),
  allow_interruptions: Joi.boolean().optional()
})

const updateAgentDto = Joi.object({
  name: Joi.string().max(255).optional(),
  voice: Joi.string().max(100).optional(),
  language: Joi.string().max(50).optional(),
  speaking_speed: Joi.number().precision(1).min(0.5).max(2.0).optional(),
  opening_greeting: Joi.string().optional(),
  system_prompt: Joi.string().optional(),
  end_call_prompt: Joi.string().optional(),
  max_call_duration: Joi.number().integer().min(1).optional(),
  allow_interruptions: Joi.boolean().optional(),
  status: Joi.string().valid('draft', 'active', 'archived').optional()
})

module.exports = {
  createAgentDto,
  updateAgentDto
}
