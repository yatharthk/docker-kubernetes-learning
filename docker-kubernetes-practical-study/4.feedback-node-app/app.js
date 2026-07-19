const fs = require('fs').promises;
const fileExists = require('fs').exists;
const path = require('path');

const express = require('express');
const bodyparser = require('body-parser');

const app = express();

app.use(bodyparser.urlencoded({extended:false}));

app.use(express.static('public'));
app.use('/feedback',express.static('feedback'));

app.get('/', (req,resp)=>{
    const filePath = path.join(__dirname,'pages','feedback.html');
    resp.sendFile(filePath);
});

app.get('/exists',(req,resp)=>{
    const filePath = path.join(__dirname,'pages','exists.html');
    resp.sendFile(filePath);
});

app.post('/create', async (req, res) => {
  const title = req.body.title;
  const content = req.body.text;

  console.log("title is",title);

  const adjTitle = title.toLowerCase();

  const tempFilePath = path.join(__dirname, 'temp', adjTitle + '.txt');
  const finalFilePath = path.join(__dirname, 'feedback', adjTitle + '.txt');

  await fs.writeFile(tempFilePath, content);
  fileExists(finalFilePath, async (exists) => {
    if (exists) {
      res.redirect('/exists');
    } else {
      await fs.rename(tempFilePath, finalFilePath);
      res.redirect('/');
    }
  });
});


//deafault port 80 
// app.listen(80);
// lets make it dynamic
app.listen(process.env.PORT) //now this will accept a port number from env variable 
// present either in docker file or in run command.

