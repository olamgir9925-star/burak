import { Request, Response } from "express";
import { T } from "../libs/types/common";
import MemberService from "../models/Member.service";
import { LoginInput, MemberInput } from "../libs/types/member";
import { MemberType } from "../libs/types/enums/memberenum";

const memberService = new MemberService(); // member service modeldan yangi object hosil qilyabmiz 

const restaurantController = {} as T;

// DEFINE 
/** restaurantcontroller-object  goHome-method req va res bu parametr 
 * va tandartlarimzga kura try hamda catch*/
restaurantController.goHome = (req: Request, res: Response) => {
  try {
    console.log("goHome");
    // LOGIC
    // SERVICE MODEL
    res.send("Home Page"); // va biz javobni qaytarb yuboryabmiz
    // send, json, redirect, end, render
  } catch (err) {
    console.log("Error, goHome:", err);
  }
};

restaurantController.getLogin = (req: Request, res: Response) => {
  try {
    console.log("getLogin");
    res.send("Login Page");
  } catch (err) {
    console.log("Error, getLogin:", err);
  }
};

restaurantController.getSignup = ((req: Request, res: Response) => {
  try {
    console.log("getSignup");
    res.send("Signup Page");
  } catch (err) {
    console.log("Error, getSignup:", err);
  }                                                                                                                                                                                                                                                      
}) as unknown as typeof restaurantController.getSignup;

restaurantController.processSignup = async (req: Request, res: Response) => {
  try {
    console.log("processSignup");
    console.log("body:", req.body);
    const newMember: MemberInput = req.body,
    result = await memberService.signup(newMember);
    // TODO sessions authcation
    res.send(result);
 } catch (err) {
    console.log("Error, processSignup  :", err);
    res.send(err);
  }
};

restaurantController.processLogin = async (req: Request, res: Response) => {
  try {
    console.log("processLogin");
    console.log("body:", req.body);
    const input: LoginInput = req.body,
    result = await memberService.processLogin(input); // Call 
    // TODO sessions authcation

    res.send(result);
  } catch (err) {
    console.log("Error, processLogin:", err);
    res.send(err);
  }
};


export default restaurantController;
