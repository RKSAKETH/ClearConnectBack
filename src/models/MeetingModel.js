import {model} from "mongoose"
import meetingSchema from "../schemas/MeetingSchema.js"

const meetingModel = model("meeting",meetingSchema)

export default meetingModel
