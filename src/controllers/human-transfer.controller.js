const humanTransferService = require('../services/human-transfer.service')
const { SuccessResponceHandle } = require('../common/helper')

class HumanTransferController {
  async createTransfer(req, res) {
    const result = await humanTransferService.createTransfer(
      req.body,
      req.userId
    )
    return res
      .status(201)
      .send(
        SuccessResponceHandle(
          201,
          'Human transfer created successfully',
          result
        )
      )
  }

  async getTransfer(req, res) {
    const result = await humanTransferService.getTransfer(
      parseInt(req.params.id),
      req.userId
    )
    return res
      .status(200)
      .send(
        SuccessResponceHandle(
          200,
          'Human transfer retrieved successfully',
          result
        )
      )
  }

  async listTransfers(req, res) {
    const result = await humanTransferService.listTransfers(
      parseInt(req.query.workspace_id),
      req.userId
    )
    return res
      .status(200)
      .send(
        SuccessResponceHandle(
          200,
          'Human transfers retrieved successfully',
          result
        )
      )
  }

  async updateTransfer(req, res) {
    const result = await humanTransferService.updateTransfer(
      parseInt(req.params.id),
      req.body,
      req.userId
    )
    return res
      .status(200)
      .send(
        SuccessResponceHandle(
          200,
          'Human transfer updated successfully',
          result
        )
      )
  }

  async deleteTransfer(req, res) {
    const result = await humanTransferService.deleteTransfer(
      parseInt(req.params.id),
      req.userId
    )
    return res
      .status(200)
      .send(
        SuccessResponceHandle(
          200,
          'Human transfer deleted successfully',
          result
        )
      )
  }
}

module.exports = new HumanTransferController()
