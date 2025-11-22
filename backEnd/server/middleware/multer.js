const multer = require('multer');
const path = require('path')
const fs = require('fs');

const uploadPath = path.join(__dirname, '../uploads/images');

if(!fs.existsSync(uploadPath)){
    fs.mkdirSync(uploadPath, {recursive:true});
}
const storage = multer.diskStorage({
    destination: function(req, file, cb){
        cb(null, uploadPath);
    },
    filename: function(req, file, cb){
        const useSuffix = Date.now() + '-' + file.originalname
        cb(null, useSuffix)
    }
})


const upload = multer({storage : storage})

module.exports = upload;


