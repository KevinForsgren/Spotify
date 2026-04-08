import mongoose from "mongoose";

const songsSchema = new mongoose.Schema({})

export const User = mongoose.models("Song", songsSchema)