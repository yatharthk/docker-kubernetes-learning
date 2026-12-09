const express = require("express");
const bodyParser = require("body-parser");
const mongoose = require("mongoose");

const fs = require('fs');
const path = require('path');
const morgan = require('morgan');

const GoalModel = require("./model/Goal");
const { log } = require("console");

const app = express();


const accessLogStream = fs.createWriteStream(
    path.join(__dirname,'logs','access.log'),{flags: 'a'}
);
app.use(morgan("combined",{stream: accessLogStream}));

app.use(bodyParser.json());

app.use((req,resp,next)=>{
    resp.setHeader('Access-Control-Allow-Origin', '*');
    resp.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
    resp.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        return resp.sendStatus(204);
    }
    
    next();
})

//fetch all goals
app.get("/goals",async (req,resp)=>{
    console.log("Trying to fetch all goals")
    try{
        const goals = await GoalModel.find();
        resp.status(200).json(
            { goals: goals.map((goal)=>({
                id: goal.id,
                text: goal.text
            }))
            }
        );
        console.log('FETCHED GOALS');
    }
    catch(error){
        console.log("Error occcurred while fetching goals");
        console.log(error.message);
        resp.status(500).json({message: "Error occurred while fetching goals"});
    }

});


//save a goal
app.post("/goals",async (req,resp)=>{
    console.log("Trying to save goal",req.body);
    
    const text = req.body.goal;

    //check if a valid text
    if(!text || text.trim().length==0){
        console.log("Invalid input, No text provided")
        return resp.status(422).json({message: "Invalid goal text"});
    }

    const tempGoal = new GoalModel({text: text});
    try{
        await tempGoal.save();
        resp.status(201).json({message: "Goal added successfully",goal:{id: tempGoal.id,text: text}})
    }
    catch (error){
        console.log("Unexpected error occurred while saving the goal");
        console.log(error.message);
        resp.status(500).json({message: "Error occurred while saving the goal"});
    }

});

//findOne
app.get("/goals/:id", async (req,resp)=>{
    const id = req.params.id;
    console.log("Attempting to find the id",id);
    try{
        const goalRes = await GoalModel.findOne({_id:id});
        console.log("extracted response",goalRes.data);
        resp.status(200).json({goal:goalRes.data.goal});
    }
catch(err){
    resp.status(400).json({message:"Error ocuurred while fetching",err})
}
})


//delete a goal
app.delete("/goals/:id",  async (req,resp)=>{
    console.log("Attempting goal deletion");
    
    try{
        const goalId = req.params.id;
        console.log("Id found is",goalId)
        await GoalModel.deleteOne({_id: goalId});
        console.log("Goal deletion success");
        resp.status(200).json({message:"Goal deleted successfully"});
    }
    catch(error){
        console.log("Error occurred while deleting goal")
        console.log(error.message);
        resp.status(500).json({message:"Failed to  delete goal"});
    }
});



//connnect to mongo db and then start the application 
// mongoose.connect("mongodb://localhost:27017/goals") //this is for local purely
// mongoose.connect("mongodb://host.docker.internal:27017/goals") //this is for docker getting access through local machine
// mongoose.connect("mongodb://mongodb:27017/goals") //this is purely container based communication(c to c)
// mongoose.connect("user:password@mongodb://mongodb:27017/goals") //connecting to authenticated mongo db instance on docker.
mongoose.connect(`${process.env.MONGODB_USERNAME}:${process.env.MONGODB_PASSWORD}@mongodb://mongodb:27017/goals`)//reading username and password from env variables  
//if we dont want to use the default values provided in dockerfile , we can pass in our new calues using -e flag while initializing docker container.
//eg: docker run -d -e MONGODB_USERNAME=ABCD -e MONDODB_PASSWORD=12345
.catch((err)=>{
            console.error('FAILED TO CONNECT TO MONGODB');
            console.error(err);
        })
.then(()=>{
            console.log("Connected to MongoDB");
            app.listen(8080);
        });



