const mongoose = require('mongoose');

 async function connectDB()
{
     await mongoose.connect(process.env.MongooseURL)

    .then(()=>
    {
        console.log("connected to database");
    })
    .catch((err)=>
    {
        console.log("error connecting to database",err);
    })
}

module.exports = connectDB;