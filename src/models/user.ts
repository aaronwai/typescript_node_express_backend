import mongoose from "mongoose";
import { Auth } from "../common/services/auth";
import { CarDoc } from "./car";
import { SaleDoc } from "./sale";
interface UserAttrs {
  email: string;
  password: string;
  cars?: Array<CarDoc>;
  sales?: Array<SaleDoc>;
}

export interface UserDoc extends mongoose.Document {
  id: string;
  email: string;
  password: string;
  cars?: Array<CarDoc>;
  sales?: Array<SaleDoc>;
}

interface UserModel extends mongoose.Model<UserDoc> {
  build(attrs: UserAttrs): UserDoc;
}
const userSchema = new mongoose.Schema<UserDoc>(
  {
    email: {
      type: String,
      required: true,
    },
    password: {
      type: String,
      required: true,
    },
    cars: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Car",
      },
    ],
    sales: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Sale",
      },
    ],
  },
  {
    toJSON: {
      transform(doc, ret: any) {
        ret.id = ret._id;
        delete ret._id;
        delete ret.password;
      },
    },
  },
);

userSchema.pre("save", async function () {
  if (this.isModified("password")) {
    const hashed = await Auth.pwdToHash(this.get("password"));
    this.set("password", hashed);
  }
});
userSchema.statics.build = (attrs: UserAttrs) => {
  return new User(attrs);
};

const User = mongoose.model<UserDoc, UserModel>("User", userSchema);
export default User;
