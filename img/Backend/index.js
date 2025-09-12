const express = require("express");
const db = require('./Auth/db');
require('dotenv').config();
const StudentProfileRoutes = require('./Routers/StudentProfileRouter');
const cors = require('cors');
const app = express();

const PORT = process.env.PORT;



app.use(cors());
app.use(express.json());


app.use('/api/studentsProfile', StudentProfileRoutes);

app.listen(PORT, () => {
   console.log(`Server is running on https://localhost:${PORT}`);
})