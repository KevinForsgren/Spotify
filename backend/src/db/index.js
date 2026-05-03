import mongoose from "mongoose";
import { DB_NAME } from "../constant.js";

const connectDB = async (mongoURI) => {
    try {
        const connectionInstance = await mongoose.connect(`${mongoURI}`);

        console.log(
            `MongoDB Connected Successfully || DB HOST: ${connectionInstance.connection.host}`
        );
    } catch (error) {
        console.log("DataBase Connection Error: \n", error);
        throw error;
        process.exit(1);
    }
};

export default connectDB;

// To-do
// add database name /spotify in mongoose.connect
