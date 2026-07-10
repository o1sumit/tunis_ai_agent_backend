const multer = require('multer')
const path = require('path')
const fs = require('fs')

const ensureUploadDir = (dir) => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
  }
}

const createStorage = (uploadDir) => {
  ensureUploadDir(uploadDir)

  return multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, uploadDir)
    },
    filename: (req, file, cb) => {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9)
      const ext = path.extname(file.originalname)
      const name = path.basename(file.originalname, ext)
      cb(null, name + '-' + uniqueSuffix + ext)
    }
  })
}

const csvFileFilter = (req, file, cb) => {
  const allowedMimes = [
    'text/csv',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  ]

  if (allowedMimes.includes(file.mimetype)) {
    cb(null, true)
  } else {
    cb(new Error('Only CSV and Excel files are allowed'), false)
  }
}

const documentFileFilter = (req, file, cb) => {
  const allowedMimes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/plain',
    'text/markdown'
  ]

  if (allowedMimes.includes(file.mimetype)) {
    cb(null, true)
  } else {
    cb(new Error('Only PDF, DOCX, TXT, and MD files are allowed'), false)
  }
}

const createUpload = (uploadDir, fileFilter, limits = {}) => {
  const defaultLimits = {
    fileSize: 20 * 1024 * 1024 // 20MB default
  }

  return multer({
    storage: createStorage(uploadDir),
    fileFilter,
    limits: { ...defaultLimits, ...limits }
  })
}

const uploadCSV = (fieldName = 'csv_file') => {
  const uploadsDir = path.join(__dirname, '../../uploads/csvs')
  const upload = createUpload(uploadsDir, csvFileFilter)
  return upload.single(fieldName)
}

const uploadDocuments = (fieldName = 'documents', maxCount = 10) => {
  const uploadsDir = path.join(__dirname, '../../uploads/knowledge-documents')
  const upload = createUpload(uploadsDir, documentFileFilter)
  return upload.array(fieldName, maxCount)
}

const uploadSingle = (fieldName, uploadDir, fileFilter) => {
  const upload = createUpload(uploadDir, fileFilter)
  return upload.single(fieldName)
}

const uploadMultiple = (fieldName, uploadDir, fileFilter, maxCount = 10) => {
  const upload = createUpload(uploadDir, fileFilter)
  return upload.array(fieldName, maxCount)
}

module.exports = {
  uploadCSV,
  uploadDocuments,
  uploadSingle,
  uploadMultiple,
  createUpload,
  ensureUploadDir,
  csvFileFilter,
  documentFileFilter
}
