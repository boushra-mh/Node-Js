const mongoose=require('mongoose');

const dotenv = require('dotenv');
dotenv.config({path: './config.env'});

const app = require('./app');

//console.log(app.get('env'));
console.log(process.env);

mongoose.connect(process.env.CONN_STR)
.then(() => {
  console.log('✅ DB Connection Successfully ...!');
})
.catch((err) => {
  console.log('❌ DB Connection Error:', err.message);
});

const movieShema = new mongoose.Schema({

    name:{
        type:String,
        required:[true,'this field is required'],
        unique:true
    },
    releaseYear:Number,
    duration:{
        type:Number,
        required:[true,'Duration year is required']
    }

});

const movie=mongoose.model('Movie',movieShema);
const testMovie= new movie({
name:"Boushra",
releaseYear:1234,
duration:23

});
testMovie.save().then(doc=>{
    console.log(doc);
})
.catch(err=>{
    console.log('error is +'  + err);
})



const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log('server has started...');
})
