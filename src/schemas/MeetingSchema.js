import {Schema} from "mongoose"

const meetingSchema = new Schema({
    user_id : {type : String , required : true},
    meetingCode : {type : Number , required : true},
    date : {type: Date , default : Date.now , required : true}
})

export default meetingSchema