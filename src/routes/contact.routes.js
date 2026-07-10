const AsyncHandler = require('express-async-handler')
const contactController = require('../controllers/contact.controller.js')
const Validator = require('../config/joi-validator')
const { createContactDto, updateContactDto } = require('../dtos/contact.dto.js')
const authJwt = require('../middlewares/authentication.middleware.js')
const { uploadSingle } = require('../middlewares/multer.middleware.js')

module.exports = function (app) {
  /**
   * @swagger
   * /contacts:
   *   post:
   *     summary: Create a new contact
   *     tags: [Contacts]
   *     security:
   *       - bearerAuth: []
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             required:
   *               - group_id
   *               - name
   *             properties:
   *               group_id:
   *                 type: integer
   *               name:
   *                 type: string
   *               phone_number:
   *                 type: string
   *               email:
   *                 type: string
   *               notes:
   *                 type: string
   *     responses:
   *       201:
   *         description: Contact created successfully
   *       400:
   *         description: Invalid input
   *       401:
   *         description: Unauthorized
   */
  app.post(
    '/contacts',
    [authJwt],
    Validator.body(createContactDto),
    AsyncHandler(contactController.createContact.bind(contactController))
  )

  /**
   * @swagger
   * /contacts:
   *   get:
   *     summary: List all contacts in a group
   *     tags: [Contacts]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: query
   *         name: group_id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Contacts retrieved successfully
   *       401:
   *         description: Unauthorized
   */
  app.get(
    '/contacts',
    [authJwt],
    AsyncHandler(contactController.listContacts.bind(contactController))
  )

  /**
   * @swagger
   * /contacts/{id}:
   *   get:
   *     summary: Get a specific contact
   *     tags: [Contacts]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Contact retrieved successfully
   *       404:
   *         description: Contact not found
   *       401:
   *         description: Unauthorized
   */
  app.get(
    '/contacts/:id',
    [authJwt],
    AsyncHandler(contactController.getContact.bind(contactController))
  )

  /**
   * @swagger
   * /contacts/{id}:
   *   put:
   *     summary: Update a contact
   *     tags: [Contacts]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               name:
   *                 type: string
   *               phone_number:
   *                 type: string
   *               email:
   *                 type: string
   *               notes:
   *                 type: string
   *               is_active:
   *                 type: boolean
   *     responses:
   *       200:
   *         description: Contact updated successfully
   *       400:
   *         description: Invalid input
   *       401:
   *         description: Unauthorized
   *       404:
   *         description: Contact not found
   */
  app.put(
    '/contacts/:id',
    [authJwt],
    Validator.body(updateContactDto),
    AsyncHandler(contactController.updateContact.bind(contactController))
  )

  /**
   * @swagger
   * /contacts/{id}:
   *   delete:
   *     summary: Delete a contact
   *     tags: [Contacts]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: id
   *         required: true
   *         schema:
   *           type: integer
   *     responses:
   *       200:
   *         description: Contact deleted successfully
   *       401:
   *         description: Unauthorized
   *       404:
   *         description: Contact not found
   */
  app.delete(
    '/contacts/:id',
    [authJwt],
    AsyncHandler(contactController.deleteContact.bind(contactController))
  )

  /**
   * @swagger
   * /contacts/search/{group_id}:
   *   get:
   *     summary: Search contacts in a group
   *     tags: [Contacts]
   *     security:
   *       - bearerAuth: []
   *     parameters:
   *       - in: path
   *         name: group_id
   *         required: true
   *         schema:
   *           type: integer
   *         description: Group ID to search within
   *       - in: query
   *         name: search
   *         required: false
   *         schema:
   *           type: string
   *         description: Search term to filter contacts by name, phone, or email
   *     responses:
   *       200:
   *         description: Contacts retrieved successfully
   *       400:
   *         description: Invalid group_id
   *       401:
   *         description: Unauthorized
   *       404:
   *         description: Group not found
   */
  app.get(
    '/contacts/search/:group_id',
    [authJwt],
    AsyncHandler(contactController.searchContact.bind(contactController))
  )

  /**
   * @swagger
   * /contacts/import-csv:
   *   post:
   *     summary: Import contacts from CSV file or text
   *     tags: [Contacts]
   *     security:
   *       - bearerAuth: []
   *     requestBody:
   *       required: true
   *       content:
   *         multipart/form-data:
   *           schema:
   *             type: object
   *             required:
   *               - workspace_id
   *               - import_destination
   *             properties:
   *               workspace_id:
   *                 type: integer
   *                 description: Workspace ID
   *               csv_file:
   *                 type: string
   *                 format: binary
   *                 description: CSV file (Name, Phone, Email, Notes columns required)
   *               csv_text:
   *                 type: string
   *                 description: Raw CSV text as alternative to file upload
   *               import_destination:
   *                 type: string
   *                 enum: [new, existing]
   *                 description: Create new group or import into existing group
   *               group_name:
   *                 type: string
   *                 description: Required if import_destination is "new"
   *               existing_group_id:
   *                 type: integer
   *                 description: Required if import_destination is "existing"
   *     responses:
   *       201:
   *         description: Contacts imported successfully
   *       400:
   *         description: Invalid input or CSV format
   *       401:
   *         description: Unauthorized
   *       404:
   *         description: Workspace or group not found
   */
  // app.post(
  //   '/contacts/import-csv',
  //   [authJwt, uploadSingle('csv_file')],
  //   AsyncHandler(
  //     contactController.importContactsFromCSV.bind(contactController)
  //   )
  // )
}
