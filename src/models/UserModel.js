import {model} from "mongoose"
import userSchema from "../schemas/UserSchema.js";

const userModel = model("user",userSchema);

export default userModel