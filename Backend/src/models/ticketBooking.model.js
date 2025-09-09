import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
    eventId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "event",
        required: true
    },
    bookedBy: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        refPath: 'bookedByModel' // dynamic reference based on this field
    },
    bookedByModel: {
        type: String,
        required: true,
        enum: ["user", "company"]
    },
    bookingDate: {
        type: Date,
        default: Date.now
    },
    status: {
        type: String,
        enum: ["Pending", "Approved", "Rejected"],
        default: "Pending"
    }
}, {
    timestamps: true
});

// Indexes
// bookingSchema.index({ bookedBy: 1, eventId: 1 });  indexing is resource consuming but helps in better searching

export const bookingModel = mongoose.model("booking", bookingSchema);


// CREATE A BOOKING
    // await bookingModel.create({
    // eventId: eventId,
    // bookedBy: someUserOrCompanyId,
    // bookedByModel: "user", // or "company"
    // });

// Get All Bookings by a Specific Booker 
    // const bookings = await bookingModel.find({
    // bookedBy: userIdOrCompanyId,
    // bookedByModel: "user" // or "company"
    // }).populate("eventId");


// POPULATE BOOKER INFO

    // const bookings = await bookingModel.find().populate("bookedBy").populate("eventId");
