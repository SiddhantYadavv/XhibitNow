import mongoose from "mongoose";

const eventSchema = new mongoose.Schema({
    eventName: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    theme: {
        type: String,
    },
    date: {
        type: String,
        required: true
    },
    time: {
        hours: {
            type: Number,
            required: true
        },
        minutes: {
            type: Number,
            required: true
        }
    },
    duration: {
        type: Number,
        required: true
    },
    space: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "space",
        required: true
    },
    capacity: {
        type: Number,
        required: true
    },
    eventType: {
        type: String,
        enum: ["Free", "Paid"],
        required: true
    },
    ticketPrice: {
        type: Number,
        validate: {
            validator: function (v) {
                if (this.eventType === "Paid") return v !== undefined;
                return true;
            },
            message: "Ticket price is required for paid events."
        }
    },
    discountCode: {
        type: String,
    },
    discountPercentage: {
        type: Number,
        min: 0,
        max: 100,
        validate: {
            validator: function (v) {
                if (this.discountCode) return v !== undefined;
                return true;
            },
            message: "Discount percentage must be provided if a discount code is set."
        }
    },

    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "company",
        required: true
    }
})

export const eventModel = mongoose.model("event", eventSchema)