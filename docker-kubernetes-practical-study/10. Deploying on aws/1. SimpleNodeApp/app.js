const path = require("path");
const express =  require("express");
const app = express();

app.use(express.static("public"));

app.get('/',(req,resp)=>{
    const filePath = path.join(__dirname,'views','welcome.html');
    resp.sendFile(filePath);
});

app.listen(80);