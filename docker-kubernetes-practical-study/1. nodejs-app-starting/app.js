const express = require('express')
const bodyParser = require('body-parser')

const app = express();

app.use(
    bodyParser.urlencoded({extended:false})
)

app.use(express.static('public'))
let userGoal = "dummy goal"


app.get('/',(req,resp)=>{
let htmlBody = `<html>
      <head>
        <link rel="stylesheet" href="styles.css">
      </head>
      <body>
        <section>
          <h2>My Course Goal!</h2>
          <h3>${userGoal}</h3>
        </section>
        <form action="/store-goal" method="POST">
          <div class="form-control">
            <label>Course Goal</label>
            <input type="text" name="goal">
          </div>
          <button>Set Course Goal</button>
        </form>
      </body>
    </html>`;
    resp.send(htmlBody)
});

app.post('/store-goal',(req,resp)=>{
    const enteredGoal = req.body.goal;
    console.log("goal",enteredGoal);
    userGoal = enteredGoal;
    resp.redirect('/');
});

app.listen(8080);
console.log("App started at http://localhost:8080")

