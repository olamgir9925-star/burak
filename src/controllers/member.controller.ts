import { Request, Response } from "express";
import { T } from "../libs/types/common";

const memberController: {
  goHome: (req: Request, res: Response) => void;
  getLogin: (req: Request, res: Response) => void;
  getSignup: (req: Request, res: Response) => void;
} = {} as {
  goHome: (req: Request, res: Response) => void;
  getLogin: (req: Request, res: Response) => void;
  getSignup: (req: Request, res: Response) => void;
};

memberController.goHome = (req: Request, res: Response) => {
  try {
    res.send("Home Page");
  } catch (err) {
    console.log("Error, goHome:", err);
  }
};

memberController.getLogin = (req: Request, res: Response) => {
  try {
    res.send("Login Page");
  } catch (err) {
    console.log("Error, getLogin:", err);
  }
};

memberController.getSignup = (req: Request, res: Response) => {
  try {
    res.send("Signup Page");
  } catch (err) {
    console.log("Error, getSignup:", err);
  }
};

export default memberController;
