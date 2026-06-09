const express=require("express");
const  cors=require("cors");
const connectDB=require('./config/db_connect');
const app = express();
require('dotenv').config();
require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"]);

// connect to DB
connectDB();



// routes

app.use(express.json());
app.use(cors());
app.use("/user",require("./routes/user"))
app.use("/product",require("./routes/product"))
app.use("/commande",require("./routes/commande"))

//server
const PORT=process.env.PORT;
app.listen(PORT,(err)=> err ?
console.log(err) : console.log("server is running"));