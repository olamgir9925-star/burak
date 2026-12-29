import { LoginInput, Member, MemberInput } from "../libs/types/member";
import MemberModel from "../schema/Member.model";
import Errors, { HttpCode, Message } from "../libs/Errors";
import { MemberType } from "../libs/types/enums/memberenum";
import e from "express";
import * as bcrypt from "bcryptjs";

class MemberService {
  private readonly memberModel;

  constructor() {
    this.memberModel = MemberModel;
  }

  public async processSignup(input: MemberInput): Promise<Member> {
    const exict = await this.memberModel.findOne({memberType: MemberType.RESTAURANT})
    .exec();

    if(exict) throw new Errors(HttpCode.BAD_REQUEST, Message.CREATE_FAILD);
    
    console.log("before:", input.memberPassword);
    if (!input.memberPassword) {
      throw new Errors(HttpCode.BAD_REQUEST, Message.CREATE_FAILD);
    }
    const salt = await bcrypt.genSalt();
    input.memberPassword = await bcrypt.hash(input.memberPassword, salt);
    console.log("after:", input.memberPassword);
    
    try {
      const result = await this.memberModel.create(input as any);
      result.memberPassword = "";
      return result.toObject() as unknown as Member;
    } catch (err) {
      throw new Errors(HttpCode.BAD_REQUEST, Message.CREATE_FAILD);
    }
  }
  
  public async processLogin(input: LoginInput): Promise<Member> {
    const member = await this.memberModel
    .findOne(
      { memberNick: input.memberNick },
    {memberNick: 1, memberPassword: 1 }
    )
    

    .exec();
    if (!member) throw new Errors(HttpCode.NOT_FOUND, Message.NO_MEMBER_NICK);
    
    const isMatch = await bcrypt.compare(
      input.memberPassword,
      member.memberPassword
    );
    if (!isMatch)
      throw new Errors(HttpCode.UNAUTHORIZED, Message.WRONG_PASSWORD);
    
    const result = await this.memberModel.findById(member._id).exec();
    if (!result) throw new Errors(HttpCode.NOT_FOUND, Message.NO_MEMBER_NICK);
    return result.toObject() as unknown as Member;
    
  }
}

export default MemberService;
