const csv = require('csv-parser')
const { Readable } = require('stream')

/**
 * Parse CSV from file buffer
 * @param {Buffer} buffer - File buffer
 * @returns {Promise<Array>} Parsed CSV rows
 */
const parseCSVBuffer = (buffer) => {
  return new Promise((resolve, reject) => {
    const rows = []

    Readable.from([buffer])
      .pipe(csv())
      .on('data', (row) => {
        rows.push(row)
      })
      .on('end', () => {
        resolve(rows)
      })
      .on('error', (error) => {
        reject(error)
      })
  })
}

/**
 * Parse CSV from raw text
 * @param {string} text - Raw CSV text
 * @returns {Promise<Array>} Parsed CSV rows
 */
const parseCSVText = (text) => {
  return new Promise((resolve, reject) => {
    const rows = []

    Readable.from([text])
      .pipe(csv())
      .on('data', (row) => {
        rows.push(row)
      })
      .on('end', () => {
        resolve(rows)
      })
      .on('error', (error) => {
        reject(error)
      })
  })
}

/**
 * Validate and transform CSV rows into contact objects
 * @param {Array} rows - CSV rows
 * @returns {Array} Transformed contacts
 */
const validateAndTransformContacts = (rows) => {
  if (!rows || rows.length === 0) {
    throw new Error('CSV file is empty')
  }

  const requiredColumns = ['name', 'phone', 'email', 'notes']
  const firstRow = rows[0]

  const headerMapping = {}
  Object.keys(firstRow).forEach((key) => {
    const lowerKey = key.toLowerCase().trim()
    const matchedColumn = requiredColumns.find(
      (col) => col.toLowerCase() === lowerKey
    )
    if (matchedColumn) {
      headerMapping[matchedColumn] = key
    }
  })

  if (!headerMapping.name) {
    throw new Error('CSV must contain a "Name" column')
  }

  return rows.map((row) => ({
    name: row[headerMapping.name]?.trim() || '',
    phone_number: row[headerMapping.phone]?.trim() || null,
    email: row[headerMapping.email]?.trim() || null,
    notes: row[headerMapping.notes]?.trim() || null,
    is_active: true
  }))
}

module.exports = {
  parseCSVBuffer,
  parseCSVText,
  validateAndTransformContacts
}
