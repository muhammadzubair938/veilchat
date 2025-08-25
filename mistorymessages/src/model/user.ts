import mongoose,{Schema,Document} from "mongoose"

export interface Message extends Document{
    content :string;
    createdAt:Date;
}
const MessageSchema:Schema<Message> =new Schema({
    content:{
        type:String,
        required:true,

    },
    createdAt:{
        type:Date,
        required:true,
        default:Date.now

    }
})
export interface User extends Document{
    username:string;
    password:string;
    email:string;
    verifyCode:string;
    verifyExpiry:Date;
    isVerified:boolean;
    isAcceptingMessage:boolean;
    messages:Message[];
}
const UserSchema:Schema<User>=new Schema({
    username:{
        type:String,
        required:[true,"username is required"],
        unique:true,

    },
    password:{
        type:String,
        required:[true,"password is required"],
    },
    email:{
        type:String,
        required:[true,"email is required"],
        match:[/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,'please use a valid email'],

    },
    verifyCode:{
        type:String,
        required:[true,"verifyCode is required"],
    },
    verifyExpiry:{
        type :Date,
        
    },
    isVerified:{
        type:Boolean,
    },
     isAcceptingMessage:{
        type:Boolean,
        default:false,
     },
     messages:[MessageSchema],
    
})
const UserModel=(mongoose.models.User as mongoose.Model<User>)||mongoose.model<User>("User",UserSchema)
 
export default UserModel;