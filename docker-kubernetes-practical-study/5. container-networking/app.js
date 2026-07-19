const express = require("express")
const bodyParser = require("body-parser");
const e = require("express");

const app = express();

app.use(bodyParser.json());

const Favorite = require('./models/favorite');


//GET AND SAVE FAVORITES (Movies or characters)
app.get("/favorites",async (req,resp)=>{
    const fav = await Favorite.find();
    resp.status(200).json(
        {favorite:fav}
    );
});

app.post('/favorites', async (req, res) => {
  const favName = req.body.name;
  const favType = req.body.type;
  const favUrl = req.body.url;

  try {
    if (favType !== 'movie' && favType !== 'character') {
      throw new Error('"type" should be "movie" or "character"!');
    }
    const existingFav = await Favorite.findOne({ name: favName });
    if (existingFav) {
      throw new Error('Favorite exists already!');
    }
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }

  const favorite = new Favorite({
    name: favName,
    type: favType,
    url: favUrl,
  });

  try {
    await favorite.save();
    res
      .status(201)
      .json({ message: 'Favorite saved!', favorite: favorite.toObject() });
  } catch (error) {
    res.status(500).json({ message: 'Something went wrong.' });
  }
});


// Fetch Movies api: using start wars api as it is free to use

app.get("/movies",async (req,resp)=>{
    try{
        const apiResp = await axios.get("https://swap.dev/api/films");
        resp.status(200).json({movies: apiResp.data});
    }catch(error){
        resp.status(500).json({message: "Error occurred while fetching movies"})
    }
});


api.get("/people",async (req,resp)=>{
    try{
        const peopleApiResp = await axios.get("http://swap.dev/api/people");
        resp.status(200).json({people: peopleApiResp.gata})
    }catch(error){
        resp.status(500).json({message: "Error occured whiel fetching people details"});
    }
});

//for mongodb installed and running locally on our system rather than from docker.
// we replace localhost: to host.docker.internal

var localURL="mongodb://localhost:27017"
var dokerToLocalURL= "mongodb://host:docker.internal:27017"


var ipAddrContainer = "mongodbContName";
var dockerContainerToContainer = "mongodb://"+ipAddrContainer+":27017";

mongoose.connect(
    dokerToLocalURL+'/swfavorites',
    {useNewUrlParser:true},
    (err)=>{
        if(err){
            console.log(err);
        }else{
            app.listen(3000);
        }
    }
);


app.listen(8080);