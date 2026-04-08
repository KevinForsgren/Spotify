import moongose from "mongoose";

const userSchema = moongose.Schema({

})

export const User = moongose.model("User", userSchema)