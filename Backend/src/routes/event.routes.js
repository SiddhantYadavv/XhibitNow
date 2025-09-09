import express from "express"
import { createEvent, getAllEvent, getAllEventsByUserId, getEventById } from "../controllers/event.controller.js"
import { body, query } from "express-validator"

const router = express.Router()

router.post(
    "/createEvent",
    [
        body("eventName")
            .isString()
            .isLength({ min: 3 })
            .withMessage("Event name should have at least 3 characters"),

        body("description")
            .isLength({ min: 3 })
            .withMessage("Description should have at least 3 characters"),

        body("category")
            .isString()
            .withMessage("Category must be a non-empty string"),

        body("theme")
            .optional({values:"null"})
            .isString()
            .withMessage("Theme must be a string"),

        body("date")
            .notEmpty()
            .withMessage("Date is required")
            .isISO8601()
            .withMessage("Date must be a valid ISO 8601 date"),

        body("time.hours")
            .notEmpty()
            .withMessage("Hours are required")
            .isInt({ min: 0, max: 23 })
            .withMessage("Hours must be between 0 and 23"),

        body("time.minutes")
            .notEmpty()
            .withMessage("Minutes are required")
            .isInt({ min: 0, max: 59 })
            .withMessage("Minutes must be between 0 and 59"),

        body("duration")
            .isInt({ min: 1 })
            .withMessage("Duration must be a positive integer"),

        body("space")
            .notEmpty()
            .withMessage("Space is required")
            .isMongoId()
            .withMessage("Space must be a valid Mongo ID"),

        body("capacity")
            .notEmpty()
            .withMessage("Capacity is required")
            .isInt({ min: 1 })
            .withMessage("Capacity must be a positive integer"),

        body("eventType")
            .notEmpty()
            .withMessage("Event type is required")
            .isIn(["Free", "Paid"])
            .withMessage("Event type must be 'Free' or 'Paid'"),

        body("ticketPrice")
            .if(body("eventType").equals("Paid"))
            .notEmpty()
            .withMessage("Ticket price is required for paid events")
            .isFloat({ min: 0 })
            .withMessage("Ticket price must be a non-negative number"),

        body("discountCode")
            .optional({values:"null"})
            .isString()
            .withMessage("Discount code must be a string"),

        body("discountPercentage")
            .optional(),

        body("createdBy")
            .notEmpty()
            .withMessage("CreatedBy is required")
            .isMongoId()
            .withMessage("CreatedBy must be a valid Mongo ID"),
    ],
    createEvent
);

router.get("/getAllEvent",
    query("page").isInt().withMessage("Page must be an integer"),
    query("limit").isInt().withMessage("Limit must be an integer"),
    query("userId").isMongoId().withMessage("Invalid User ID"),
    getAllEvent)

router.get("/getEventById",
    query("eventId").isMongoId().withMessage("Invalid Event ID"),
    query("userId").isMongoId().withMessage("Invalid user ID"),
    getEventById)


router.route("/getAllBookings").get([
    query("userId").isMongoId().withMessage("Invalid user ID")
],
    getAllEventsByUserId
)

export { router as eventRouter }