const express =require('express');

const moviesController =require ('./../Controllers/movieControllers')
const router = express.Router();

router.param('id',moviesController.checkID);
router.route('/')
.get(moviesController.getAllMovies)
.post(moviesController.vaidateBody ,moviesController.storeMovie)
 router.route('/:id')
 .get(moviesController.showMovie)
.patch(moviesController.updateMovie)
.delete(moviesController.deleteMovie)

module.exports=router;
