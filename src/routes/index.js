module.exports = (apiRouter) => {
  require('./auth.routes')(apiRouter)
  require('./workspace.routes')(apiRouter)
  require('./workspace-invite.routes')(apiRouter)
  // require('./agent.routes')(apiRouter)
  require('./contact-group.routes')(apiRouter)
  require('./contact.routes')(apiRouter)
  require('./phone-number.routes')(apiRouter)
  require('./human-transfer.routes')(apiRouter)
}
