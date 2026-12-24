// Architectural pattern: MVC, Dependency Injection, MVP
// MVC = Model view controller
// Design Pattern: Mddleware, Decotar


// CLUSTER => DATABASE => COLLECTION => DOCUMENTl
import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";

mongoose
.connect(process.env.MONGO_URL as string, {})
.then((data) => {
    console.log("MongoDB connection success");
    const PORT = process.env.PORT ?? 3003;
})
.catch((err) => console.log("ERROR on connection MogoDB", err));