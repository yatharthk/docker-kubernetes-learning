const {Schema,model} = require("mongoose");

const favSchema = new Schema(
    {   
        type: String,  //movie/character
        name: String,
        url: String
    }
);

const Favorite = model('Favorite',favSchema);

module.exports =  Favorite;