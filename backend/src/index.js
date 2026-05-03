import express from "express";
import dotenv from "dotenv";
import connectDB from "./db/index.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT;
const mongoDB = process.env.MONGODB_URI


connectDB(mongoDB)
.then( () => {

    app.get("/api", (req, res) => {
      res.send(`Adios Amigos`)
    }),

    app.listen( PORT, () => {
      console.log(`Server is running on port http://localhost:${ PORT }`)
    })
  }
)
.catch( (error) => {
    console.log(`MongoDB connection failed ${error}`);
  }
)
