const multer = require('multer');
const { v4: uuidv4 } = require('uuid');
const path = require('path');

// Multer storage with UUID filename
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, './public/images/uploads'),
  filename: (req, file, cb) => {

  const uniquename = uuidv4()
  cb(null, uniquename + path.extname(file.originalname));
}
});

const upload = multer({ storage: storage });

module.exports = upload;
