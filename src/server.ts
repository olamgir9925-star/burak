// Architectural pattern: MVC, Dependency Injection, MVP
// MVC = Model view controller
// Design Pattern: Mddleware, Decotar
import dotenv from 'dotenv';
dotenv.config();

console.log("PORT", process.env.PORT);

console.log("MONGO_URL:", process.env.MONGO_URL);

// CLUSTER => DATABASE => COLLECTION => DOCUMENTl