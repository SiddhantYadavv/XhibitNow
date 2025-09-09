import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"

const app = express()

app.use(cors({origin:"*"}))
app.use(cookieParser())
app.use(express.json({limit:"16kb"}))
app.use(express.urlencoded({extended:true,limit:"16kb"}))
app.use(express.static("public"))

import {userRouter} from "./routes/user.routes.js"
import {companyRouter} from "./routes/company.routes.js"
import { eventRouter } from "./routes/event.routes.js"
import { paymentRouter } from "./routes/payment.routes.js"
import { bookingRouter } from "./routes/booking.routes.js"
import { spaceRouter } from "./routes/space.routes.js"
import { exhibitorRouter } from "./routes/exhibitor.routes.js"

app.use("/user",userRouter)
app.use("/company",companyRouter)
app.use("/event",eventRouter)
app.use("/payment",paymentRouter)
app.use("/booking",bookingRouter)
app.use("/space",spaceRouter)
app.use("/exhibitor",exhibitorRouter)

export {app}