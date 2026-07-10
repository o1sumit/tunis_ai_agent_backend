const nodemailer = require('nodemailer')
const path = require('path')
const fs = require('fs')

// Create email transporter
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
})

/**
 * Generate workspace invite email HTML
 * @param {Object} data - Email data
 * @param {string} data.workspace_name - Name of workspace
 * @param {string} data.invitee_email - Email of invitee
 * @param {string} data.invited_by_user_name - Name of user sending invite
 * @param {string} data.accept_link - Frontend URL with invite_id for accepting
 * @returns {string} HTML email template
 */
const generateInviteEmailHTML = (data) => {
  const { workspace_name, invitee_email, invited_by_user_name, accept_link } =
    data

  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Tunis Agent AI - Workspace Invitation</title>
      <style>
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background-color: #f5f5f5;
          margin: 0;
          padding: 20px;
        }
        .container {
          max-width: 600px;
          margin: 0 auto;
          background-color: #ffffff;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }
        .header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 40px 20px;
          text-align: center;
        }
        .header h1 {
          margin: 0;
          font-size: 28px;
          font-weight: 300;
          letter-spacing: 1px;
        }
        .header-line {
          width: 100%;
          height: 4px;
          background-color: #00d4aa;
          margin: 20px 0 0 0;
        }
        .content {
          padding: 40px;
          color: #333;
        }
        .greeting {
          font-size: 18px;
          color: #666;
          margin-bottom: 20px;
        }
        .main-text {
          font-size: 15px;
          line-height: 1.6;
          color: #666;
          margin-bottom: 30px;
        }
        .workspace-box {
          background-color: #f8f9fa;
          border-left: 4px solid #00d4aa;
          padding: 20px;
          margin: 30px 0;
          border-radius: 4px;
        }
        .workspace-label {
          font-size: 12px;
          font-weight: 600;
          color: #999;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 8px;
        }
        .workspace-name {
          font-size: 24px;
          font-weight: 600;
          color: #333;
        }
        .cta-text {
          font-size: 15px;
          color: #666;
          margin: 30px 0;
        }
        .button-container {
          text-align: center;
          margin: 30px 0;
        }
        .button {
          display: inline-block;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 14px 40px;
          text-decoration: none;
          border-radius: 4px;
          font-weight: 600;
          font-size: 15px;
          transition: transform 0.2s;
        }
        .button:hover {
          transform: scale(1.05);
        }
        .footer {
          padding: 30px 40px;
          background-color: #f8f9fa;
          border-top: 1px solid #e9ecef;
          font-size: 13px;
          color: #999;
          text-align: center;
        }
        .footer-text {
          margin: 10px 0;
        }
        .divider {
          height: 1px;
          background-color: #e9ecef;
          margin: 20px 0;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Tunis Agent AI.</h1>
          <div class="header-line"></div>
        </div>

        <div class="content">
          <h2 style="font-size: 24px; margin: 0 0 20px 0; color: #333;">You've been invited!</h2>

          <p class="greeting">Hello,</p>

          <p class="main-text">
            You have been invited by <strong>${invited_by_user_name}</strong> to join and collaborate on the workspace <strong>${workspace_name}</strong> in Tunis Agent AI. Join now to collaborate, launch, and monitor your conversational voice agent campaigns in one shared space.
          </p>

          <div class="workspace-box">
            <div class="workspace-label">Workspace</div>
            <div class="workspace-name">${workspace_name}</div>
          </div>

          <p class="cta-text">
            Click the button below to accept the invitation and get started:
          </p>

          <div class="button-container">
            <a href="${accept_link}" class="button">Accept & Join Workspace</a>
          </div>

          <div class="divider"></div>

          <p style="font-size: 13px; color: #999; margin: 20px 0;">
            This invitation was sent to <strong>${invitee_email}</strong>.<br>
            If you did not expect this invitation, you can safely ignore this email.
          </p>
        </div>

        <div class="footer">
          <p class="footer-text">© 2026 Tunis Agent AI. All rights reserved.</p>
        </div>
      </div>
    </body>
    </html>
  `
}

/**
 * Send workspace invitation email
 * @param {Object} options - Email options
 * @param {string} options.invitee_email - Recipient email
 * @param {string} options.workspace_name - Workspace name
 * @param {string} options.invited_by_user_name - Inviter name
 * @param {string} options.invite_id - Invitation ID for accept link
 * @returns {Promise} Email send result
 */
const sendInviteEmail = async (options) => {
  const { invitee_email, workspace_name, invited_by_user_name, invite_id } =
    options

  const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000'
  const accept_link = `${frontendUrl}invite/${invite_id}`

  const htmlContent = generateInviteEmailHTML({
    workspace_name,
    invitee_email,
    invited_by_user_name,
    accept_link
  })

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: invitee_email,
    subject: `You're invited to join "${workspace_name}" on Tunis Agent AI`,
    html: htmlContent
  }

  return new Promise((resolve, reject) => {
    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        reject(error)
      } else {
        resolve(info)
      }
    })
  })
}

module.exports = {
  sendInviteEmail,
  generateInviteEmailHTML,
  transporter
}
