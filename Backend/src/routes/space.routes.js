import express from "express";
import { createSpace, getAllSpace, getAllSpaceByUserId, getSpaceById } from "../controllers/space.controller.js";
import { body, query } from "express-validator";

const router = express.Router();

router.post("/createSpace",
     [
    body("spaceName").isString().notEmpty().withMessage("Space name is required"),
    body("location").isString().notEmpty().withMessage("Location is required"),
    body("totalRooms").isInt({ min: 1 }).withMessage("Total Rooms must be an integer ≥ 1"),
    body("totalPrice").isNumeric().withMessage("price must be a number"),
   body("spaceAmenities").optional().isArray().withMessage("Space amenities must be an array").custom((arr) => arr.every(item => typeof item === "string")).withMessage("Each amenity must be a string"),
    // Validate roomList
    body("roomList").isArray({ min: 1 }).withMessage("roomList must be a non-empty array"),

    body("roomList.*.roomName").isString().notEmpty().withMessage("Each room must have a roomName"),
    body("roomList.*.size.length").isNumeric().withMessage("Each room's length must have a numeric size"),
    body("roomList.*.size.breadth").isNumeric().withMessage("Each room's breadth must have a numeric size"),
    body("roomList.*.position.x").isNumeric().withMessage("Each room's position 'X' must have a numeric value"),
    body("roomList.*.position.y").isNumeric().withMessage("Each room's position 'Y' must have a numeric value"),
    body("roomList.*.price").isNumeric().withMessage("Each room must have a numeric price"),
    body("roomList.*.amenities").isArray({ min: 1 }).withMessage("Each room must have at least one amenity"),
    body("roomList.*.amenities.*").isString().notEmpty().withMessage("Each amenity must be a non-empty string"),

    // Validate createdBy as MongoDB ObjectId
    body("createdBy")
        .isMongoId()
        .withMessage("createdBy must be a valid MongoDB ObjectId"),
    body("bookedBy")
        .optional({ nullable: true })
        .isMongoId()
        .withMessage("createdBy must be a valid MongoDB ObjectId")
],
    createSpace
);

router.get("/getAllSpaces", [
    query("page").isInt().withMessage("Page must be an integer"),
    query("limit").isInt().withMessage("Limit must be an integer"),
], getAllSpace)

router.get("/getSpaceById",
    query("id").isMongoId().withMessage("Invalid Space Id"),
    getSpaceById)

router.route("/getAllBookings").get([
    query("userId").isMongoId().withMessage("Invalid user ID")
],
    getAllSpaceByUserId
)

export { router as spaceRouter };
