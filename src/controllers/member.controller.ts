import { Request, Response } from "express";
import { T } from "../libs/types/common";
import { LoginInput, Member, MemberInput } from "../libs/types/member";
import MemberService from "../models/Member.service";
import Errors from "../libs/Errors";

const memberService = new MemberService();

const memberController = {} as T;
 

memberController.signup = (async (req: Request, res: Response) => {
  try {
    console.log("Signup");
    const input: MemberInput = req.body,
     result: Member = await memberService.signup(input);
     // TODO Tokens
    res.json({ member: result });
  } catch (err) {
    console.log("Error, processSignup  :", err);
    if(err instanceof Errors) res.status(err.code).json(err);
    else res.status(Errors.standart.code).json(Errors.standart);
    // res.json({});
  }
}) as any;

memberController.login = (async (req: Request, res: Response) => {
  try {
    console.log("Login");
    const input: LoginInput = req.body,
    result = await memberService.processLogin(input);
    // TODO Tokens
    res.json({ member: result });
  } catch (err) {
    console.log("Error, processLogin:", err);
     if(err instanceof Errors) res.status(err.code).json(err);
    else res.status(Errors.standart.code).json(Errors.standart);
   
  }
}) as any;




export default memberController;
