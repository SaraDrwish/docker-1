const express = require('express');
const app = express();

app.get('/', (req, res )=>{
    res.send("sara from res ")
}); 

app.listen(5000 , () =>{
console.log("hi sara  from listen")
} );
