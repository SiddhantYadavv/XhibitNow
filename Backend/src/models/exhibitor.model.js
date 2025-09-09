import mongoose from "mongoose";

const exhibitorSchema = new mongoose.Schema({
    roomId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    eventId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "event",
        required: true
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "company",
        required: true
    },
    
    
},{timestamps:true})

export const exhibitorModel = mongoose.model("exhibitor", exhibitorSchema)