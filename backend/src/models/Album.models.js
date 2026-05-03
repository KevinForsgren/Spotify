import mongoose from "mongoose";

const albumSchema = mongoose.Schema(
    {
        albumName: {
            type: String,
            unique: true,
        },
        songs: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Song",
            },
        ],
    },
    { timestamps: true }
);

export const Album = mongoose.model("Album", albumSchema);
