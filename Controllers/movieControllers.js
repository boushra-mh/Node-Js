let fs = require("fs");
let movies = JSON.parse(fs.readFileSync("./data/movies.json"));

exports.vaidateBody=(req,res,next)=>{
  if(!req.body.releaseYear ||!req.body.name)
  {
    return res.status(400).json({
      status:"failed" ,
      message:"Bade Request Because No Body Available"
    })
  }
  next();
  
};
exports.checkID =(req, res, next, value) => {
  console.log(`this value is` + value)

  let movie = movies.find((el) => el.id === value *1);
  if (!movie) {
   return res.status(404).json({
      status: "Failed",
      message: `This movieId ` + value + ` is not found`
    });
  };
  next();


};
exports.getAllMovies = (req, res) => {
  res.status(200).json({
    status: "success",
    requestedAt: req.requestedAt,
    count: movies.length,
    data: {
      movies: movies,
    },
  });
};

exports.showMovie = (req, res) => {
  //CONVERT ID MOVIE TO NUMBER

  const id = req.params.id * 1;

  //FIND MOVIE BASED ON ID NUMBER
  let movie = movies.find((el) => el.id === id);


  res.status(200).json({
    status: "sucess",
    data: {
      movie_is: movie,
    },
  });
};

exports.storeMovie = (req, res) => {
  let newId = movies[movies.length - 1].id + 1;
  let newmovie = Object.assign({ id: newId }, req.body);
  movies.push(newmovie);
  fs.writeFile("./data/movies.json", JSON.stringify(movies), (err) => {
    res.status(201).json({
      status: "success",
      data: {
        movie: newmovie,
      },
    });
  });
};

exports.updateMovie = (req, res) => {
  //CONVERT ID MOVIE TO NUMBER

  const id = req.params.id * 1;

  //FIND MOVIE BASED ON ID NUMBER
  // let movieToUpdate = movies.find((el) => el.id === id);
  // if (!movieToUpdate) {
  //   return res.status(404).json({

  //     status: "Failed",
  //     message: `This movieId ` + id + ` is not found`
  //   });
  // }

  let index = movies.indexOf(movieToUpdate);
  Object.assign(movieToUpdate, req.body);
  movies[index] = movieToUpdate;



  fs.writeFile('./data/movies.json', JSON.stringify(movies), (error) => {
    res.status(201).json({
      status: "sucess",
      data: {
        movieAfterUpdate: movieToUpdate
      }
    });
  });


};

exports.deleteMovie = (req, res) => {
  const id = req.params.id * 1;
  let movieToDelete = movies.find(el => el === id);
  // if (!movieToDelete) {
  //   return res.status(404).json({

  //     status: "Failed",
  //     message: `This movieId ` + id + ` is not found`
  //   });
  // }
  const index = movies.indexOf(movieToDelete);

  movies.splice(index, 1);

  fs.writeFile('./data/movies.json', JSON.stringify(movies), (err) => {


    return res.status(204).json({
      status: "sucess",
      message: "This movies deleted successfully",
      data: {
        moviesToDelete: null
      }

    });

  });

};
