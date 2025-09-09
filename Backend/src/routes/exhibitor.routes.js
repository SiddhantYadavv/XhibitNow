import express from "express";
import { body, query } from "express-validator";
import { bookExhibitorRoom, getAllExhibitorRoomsByUserId } from "../controllers/exhibitor.controller.js";

const router = express.Router();

router.post("/bookExhibitorRoom", [
    
    body("roomId")
        .isMongoId()
        .withMessage("roomId must be a valid MongoDB ObjectId"),
    body("eventId")
        .isMongoId()
        .withMessage("eventId must be a valid MongoDB ObjectId"),
    body("createdBy")
        .isMongoId()
        .withMessage("createdBy must be a valid MongoDB ObjectId")
],
    bookExhibitorRoom
);

router.get("/getExhibitorRoomsByUserId", [
    query("userId")
        .isMongoId()
        .withMessage("userId must be a valid MongoDB ObjectId")
], getAllExhibitorRoomsByUserId)

export { router as exhibitorRouter };
