import express from "express";
import path from "path";
import router from "./router"
import routerAdmin from "./router-admin"
import morgan from "morgan";
import { MORGAN_FORMAT } from "./libs/types/config";

/** 1- Entrance */
const app = express();  // express framework app degan objecni beryabdi app bu maqsadli object va backend qurishda framework vazifasini bajarradi
app.use(express.static(path.join(__dirname, "public"))); // public folderni tashqariga ochiqlab beryabdi
app.use(express.urlencoded({ extended: true})); // Traditional Api uchun xizmat qiladi 
app.use(express.json());   // Rest API uchun xizmat qiladi 
app.use(morgan(MORGAN_FORMAT));  // Logging jarayonini tashkillaydi

/** 2- Sessions */

/** 3- Views */
app.set("views", path.join(__dirname, "views")); // Backendda BSSR yani frontedni qurb beradi 
app.set("view engine", "ejs");
/** 4- Routers */
app.use("/admin", routerAdmin)  // EJS Adminga hizmat qiladi 
app.use("/", router);  //  REACT // Haridorlar uchun 

export default app; 