// IMPORT PACKAGES
const { fail } = require("assert");
const { count } = require("console");
const express = require('express');

const morgan = require('morgan');
const movieRouter= require('./routes/movieRoutes');

let app = express();

const { json } = require("stream/consumers");
const router = require("./routes/movieRoutes");
app.use(express.json());
app.use(morgan('dev'));
app.use(express.static('./public'))

//SECTION -  CREATE MIDDLEWARE
app.use((req,res,next)=>{

  req.requestedAt = new Date().toISOString();
  next();

  
});


//NOTE - ROUTE HANDLER FUNCTION


// ROUTE= HTTP METHOD + URL


app.get("/", (req, res) => {
  res.status(200).send("<h1>Hello from express server .....</h1>");
});

//API MOVIES -GET
app.use('/api/v1/movies', movieRouter);
module.exports =app;



