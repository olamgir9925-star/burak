import { Member, MemberInput } from "../libs/types/member";
import MemberModel from "../schema/Member.model";
import Errors, { HttpCode, Message } from "../libs/Errors";
import { MemberType } from "../libs/types/enums/memberenum";

class MemberService {
  private readonly memberModel;

  constructor() {
    this.memberModel = MemberModel;
  }

  public async processSignup(input: MemberInput): Promise<Member> {
    const exict = await this.memberModel.findOne({memberType: MemberType.RESTAURANT})
    .exec();

    if(exict) throw new Errors(HttpCode.BAD_REQUEST, Message.CREATE_FAILD);
    try {
      const result = await this.memberModel.create(input as any);
      result.memberPassword = "";
      return result.toObject() as unknown as Member;
    } catch (err) {
      throw new Errors(HttpCode.BAD_REQUEST, Message.CREATE_FAILD);
    }
  }
}

export default MemberService;
