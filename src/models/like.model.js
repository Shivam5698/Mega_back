import mongoose,{Schema} from "mongoose";

const playlistSchema = new Schema(
    {
        name:{
            type:String,
            required:true,
        },
        description:{
            type:String,
            required:true,
        },
        video:[{
            type:Schema.Types.ObjectId,
            ref:'Video',
        }],
        owner:{
            type:Schema.Types.ObjectId,
            ref:'User',
        },
        tweet:{
            type:Schema.Types.ObjectId,
            ref:'Tweet',
        }
    },
    {
        timestamps:true,
    }
)

export const Like = mongoose.model('Like', likeSchema);