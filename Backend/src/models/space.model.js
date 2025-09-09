import mongoose from "mongoose";

const spaceSchema = new mongoose.Schema({
    spaceName: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    spaceAmenities: [{
            type: String,
        }],
    coordinates: {
        longitude: {
            type: Number
        },
        latitude: {
            type: Number
        }
    },
    totalRooms: {
        type: Number,
        required: true
    },
    totalPrice: {
        type: Number,
        required: true
    },
    roomList: [{
        roomName: {
            type: String,
            required: true
        },
        size: {
            length: {
                type: Number,
                required: true
            },
            breadth: {
                type: Number,
                required: true
            }
        },
        position: {
            x: {
                type: Number,
                required: true
            },
            y: {
                type: Number,
                required: true
            }
        },
        price: {
            type: Number,
            required: true
        },
        amenities: [{
            type: String,
            required: true
        }],
        isBooked: {
            type: Boolean,
            default: false
        },
        bookedByExhibitor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "company",
            default: null
        }
    }],
    bookedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "company",
        default: null
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "company",
        default:null
    }

},{ timestamps: true })

export const spaceModel = mongoose.model("space", spaceSchema)