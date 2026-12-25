// Architectural pattern: MVC, Dependency Injection, MVP
// MVC = Model view controller
// Design Pattern: Mddleware, Decotar


// CLUSTER => DATABASE => COLLECTION => DOCUMENTl
import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";
import app from "./app"


mongoose
.connect(process.env.MONGO_URL as string, {})
.then((data) => {
    console.log("MongoDB connection success");
    const PORT = process.env.PORT ?? 3004;
    app.listen(PORT, function () {
        console.log(`The server is running successfully on por: ${PORT}`);
    });
})
.catch((err) => console.log("ERROR on connection MogoDB", err));