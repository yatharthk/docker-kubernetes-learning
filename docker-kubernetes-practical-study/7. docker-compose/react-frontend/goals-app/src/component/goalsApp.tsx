import { Fragment, useEffect, useState} from "react"
import axios from "axios";

import {Goal} from "./Goal";

export function goalsAppFe(){
    const [goalsInput,setGoalInput] = useState("");
    const [goalsList,setGoalsList] = useState<Goal[]>([]);

    const localUrl= "http://localhost:8080/goals"
    const containerUrl = "http://goals-node-be:8080/goals"

    // const [isStriked,setIsStriked] = useState(false);

    const fetchGoals = async ()=>{
        await axios
        .get(localUrl) //for local
        // .get(containerUrl) //for docker container based calls
            .then(goals=>{
                console.log(goals.data.goals)
                setGoalsList(goals.data.goals.map((g:any)=>({...g,striked:false})));
            })
            .catch((error)=>{
                console.log("Error fetching goals",error);
            });

            console.log("response recieved and populated::");
            console.log(goalsList);
    }


    useEffect(()=> {fetchGoals()},[]);

    const processSubmit = async (event:any)=>{
        event.preventDefault();

        const goalInput = new FormData(event.currentTarget).get("goalInput") as String;
        console.log("Goal input",goalInput)
        
        
        if(!goalInput || !goalInput.trim()){
            alert("Invalid input")
        }

        try{
            const response = await axios
            .post(localUrl,({goal:goalInput}));

            if(response.status!==201){
                console.error("Error occurred while saving , response status is not 201");
                throw new Error("SAVE FAILED");
            }
            console.log("Goal save success",response.data)
        }catch(error){
            console.log("Error occurred while saving goal",error);
            alert("GOAL SAVE FAILED!!::  retry");
        }

        console.log("Loading New goals");
        fetchGoals();
        console.log("Loaded your goals");
    }


    const deleteGoal = async (id:string)=>{
        console.log("id recieved",id);
        
        const resp2 = await axios
        .delete(localUrl+"/"+id)
        // .delete(containerUrl+"/"+id)
        .then(goal=>{console.log("Goal deleted :: ",id);})
        .catch((error)=>{
            console.error("Error occurred while deleting the goal",error);
        });

        fetchGoals();
        
    }


    const handleStrikeOff = (id: String)=>{
        setGoalsList(goalsList=>
            goalsList.map(goal=> goal.id==id?{...goal,striked:!goal?.striked}:goal)
        );
    }

    return (
    <Fragment>
        <div id = "counter">
    <h2 id="center">Goals App</h2>
    <div>
    <form onSubmit={processSubmit}>
        <input type="text" placeholder="Enter a goal here" name="goalInput"/>
        <button type="submit">Save goal</button>
    </form>
    </div>
    <div>
        <h2>Your current goals</h2>
        {goalsList.length==0 && <p>You dont have any goals added. Add it strike it and stay motivated.</p>}
        <div>
            <ul>
                
                { goalsList.map((goal:Goal)=>
                
                <>
                    <li key={goal?.id}> 
                    <span style={{ textDecoration: goal.striked ? "line-through" : "none" }}>
                            {goal?.text} &nbsp;
                    </span>
                    <span>
                        <button onClick={()=>handleStrikeOff(goal.id)} type="button">
                                {goal.striked ? "Undo" : "Mark as Completed"}
                        </button>
                    <button onClick={() => deleteGoal(goal?.id)} type="button">Delete</button>
                    </span>
                    </li>
                </>
                )}
            </ul>
        </div>

    </div>
    </div>
    </Fragment>)
}