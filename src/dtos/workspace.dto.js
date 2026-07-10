const Joi = require('joi')

const createWorkspaceDto = Joi.object({
  name: Joi.string().required(),
  color: Joi.string().optional()
})

const updateWorkspaceDto = Joi.object({
  name: Joi.string().required(),
  color: Joi.string().optional()
})

module.exports = {
  createWorkspaceDto,
  updateWorkspaceDto
}
