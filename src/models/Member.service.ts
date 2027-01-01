import { LoginInput, Member, MemberInput } from "../libs/types/member";
import MemberModel from "../schema/Member.model";
import Errors, { HttpCode, Message } from "../libs/Errors";
import { MemberType } from "../libs/types/enums/memberenum";
import e from "express";
import * as bcrypt from "bcryptjs";

class MemberService {
  processLogin(input: LoginInput) {
      throw new Error("Method not implemented.");
  }
  private readonly memberModel;

  constructor() {
    this.memberModel = MemberModel;
  }

  /** SPA */

  /** SSR */

  public async signup(input: MemberInput): Promise<Member> {
    if (!input.memberPassword) {
      throw new Errors(HttpCode.BAD_REQUEST, Message.CREATE_FAILD);
    }

    const salt = await bcrypt.genSalt();
    input.memberPassword = await bcrypt.hash(input.memberPassword, salt);

    const exict = await this.memberModel
      .findOne({ memberType: MemberType.RESTAURANT })
      .exec();

    if (exict) throw new Errors(HttpCode.BAD_REQUEST, Message.CREATE_FAILD);
       
    try {
      const result = await this.memberModel.create(input as any);
      result.memberPassword = "";
      return result.toJSON() as unknown as Member;
    } catch (err) {
      console.error("Error, model: signup", err);
      throw new Errors(HttpCode.BAD_REQUEST, Message.CREATE_FAILD);
    }
  }

  public async Login(input: LoginInput): Promise<Member> {
    // TODO: Consider member status later 
    const member = await this.memberModel // member schema model findOne static methodini ishlatyabmz
      .findOne(
        { memberNick: input.memberNick },
        { memberNick: 1, memberPassword: 1 },
      )

      .exec();
    if (!member) throw new Errors(HttpCode.NOT_FOUND, Message.NO_MEMBER_NICK);

    const isMatch = await bcrypt.compare(
      input.memberPassword,
      member.memberPassword,
    );
    if (!isMatch)
      throw new Errors(HttpCode.UNAUTHORIZED, Message.WRONG_PASSWORD);

    const authenticatedMember = await this.memberModel
      .findById(member._id)
      .exec();
    if (!authenticatedMember)
      throw new Errors(HttpCode.NOT_FOUND, Message.NO_MEMBER_NICK);

    authenticatedMember.memberPassword = "";
    return authenticatedMember.toJSON() as unknown as Member;
  }
}

export default MemberService;
