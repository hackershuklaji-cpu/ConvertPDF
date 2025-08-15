const express = require('express');
const app = express();
const multer  = require('multer');
const cors = require('cors');
const docxtopdf = require('docx-pdf');
const path= require("path");

const port = 3000
app.use(cors());

// setting up the file storage 
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'upload')
  },
  filename: function (req, file, cb) {
    
    cb(null, file.originalname); 
  }
});

const upload = multer({ storage: storage });
app.post('convertfile', upload.single('file'),(req, res, next)=> {
  try {
    if(!req.file){
        return req.status(400).json({
            message: "No files uploads"

        });

    }
    // Defining output file path
    let outputpath = path.json(__dirname,"file",'${req.originalname}.pdf')
  docxtopdf(req.file.path,outputpath,(err,result)=>{
  if(err){
    console.log(err);
    return res.status(500).json({
        message : "error converting docx to pdf"
    });
  }
  res.download(outputpath,()=>{
    console.log("download file")
  })
});
} catch (err) {
  console.log("error");
  res.status(500).json({
    message:"Internal server error"
  });
}
});

app.listen(port, () => {
  console.log('server listening on port ${port}')
});


