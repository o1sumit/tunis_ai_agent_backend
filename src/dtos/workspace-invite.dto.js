const Joi = require('joi')

/**
 * Validate send invite request
 */
exports.sendInviteSchema = Joi.object({
  workspace_id: Joi.number().integer().required().messages({
    'number.base': 'workspace_id must be a number',
    'any.required': 'workspace_id is required'
  }),
  invitee_email: Joi.string().email().lowercase().trim().required().messages({
    'string.email': 'invitee_email must be a valid email',
    'any.required': 'invitee_email is required'
  })
})

/**
 * Validate accept invite request
 */
exports.acceptInviteSchema = Joi.object({
  invite_id: Joi.string().uuid().required().messages({
    'string.guid': 'invite_id must be a valid UUID',
    'any.required': 'invite_id is required'
  })
})

/**
 * Validate decline invite request
 */
exports.declineInviteSchema = Joi.object({
  invite_id: Joi.string().uuid().required().messages({
    'string.guid': 'invite_id must be a valid UUID',
    'any.required': 'invite_id is required'
  })
})

/**
 * Validate get pending invites request
 */
exports.getPendingInvitesSchema = Joi.object({
  email: Joi.string().email().lowercase().trim().required().messages({
    'string.email': 'email must be a valid email',
    'any.required': 'email is required'
  })
})
