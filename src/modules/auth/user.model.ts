import mongoose, { Schema, Document } from "mongoose";
import bcrypt from "bcrypt";

export interface IUser extends Document {
  email: string;
  password: string;
  name: string;
  createdAt: Date;
  updatedAt: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

const UserSchema: Schema = new Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

// 儲存之前，自動加密密碼
UserSchema.pre("save", async function (this: IUser) {
  // 如果密碼沒有被修改，就跳過
  if (!this.isModified("password")) {
    return;
  }

  // 加密密碼
  const saltRounds = 10;
  this.password = await bcrypt.hash(this.password, saltRounds);
});

// 比對密碼的方法
UserSchema.methods.comparePassword = async function (
  candidatePassword: string,
): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

//UserSchema.methods.xxx = function() {} 是 Mongoose 的語法，意思是「幫所有 User 實例加上一個叫 xxx 的方法」。
//所以當你 await User.findOne({ email }) 拿到一個 user 物件後，這個物件就自帶 comparePassword 方法可以呼叫。

export default mongoose.model<IUser>("User", UserSchema);
