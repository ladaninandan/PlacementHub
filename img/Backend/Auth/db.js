const mongoose = require("mongoose");
const URL = "mongodb://localhost:27017/PlacementHub";

mongoose.connect(URL, {
   useNewUrlParser: true,
   useUnifiedTopology: true,
});

const db = mongoose.connection;

db.on('Connected', () => {
   console.log("MongoDB connected Successfully");
})

db.on('error', (err) => {
   console.log("MongoDB Connection Error", err);
})

db.on('disconnected', () => {
   console.log("mongoDB is Disconnected");
})

module.exports = db;