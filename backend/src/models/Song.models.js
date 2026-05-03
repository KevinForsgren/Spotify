import mongoose from "mongoose";

const songsSchema = new mongoose.Schema(
    {
        songName: {
            type: String,
            required: true,
            unique: true,
        },
        duration: {
            type: String,
            required: true,
            unique: true,
        },
        album: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Album",
        },
        coverArt: {
            type: String,
            required: true,
        },
        songPath: {
            type: String,
            required: true,
        },
    },
    { timestamps: true }
);

export const User = mongoose.models("Song", songsSchema);
