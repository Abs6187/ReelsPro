import mongoose, { Schema, model, models, Model as MongooseModel } from "mongoose";
import bcrypt from "bcryptjs";
import { shouldUseMockDatabase, mockModels, MockCollection } from "@/lib/mock-db";

export interface IUser {
    email: string,
    password: string,
    _id?: mongoose.Types.ObjectId | string,
    createdAt?: Date,
    updatedAt?: Date
}

const userSchema = new Schema<IUser>(
    {
    email:{
        type: String,
        required: true,
        unique: true
    },
    password:{
        type: String,
        required: true
    },
    },
    {
        timestamps: true
    }
)

userSchema.pre("save", async function(next){
    if(this.isModified("password")){
        this.password = await bcrypt.hash(this.password, 10)
    }
    next()
})

// Determine which model to use
let UserModel: MongooseModel<IUser> | MockCollection;

if (shouldUseMockDatabase()) {
    console.log("Using mock User model");
    UserModel = mockModels.User as MockCollection;
} else {
    // Use the real Mongoose model
    UserModel = (models?.User as MongooseModel<IUser>) || model<IUser>("User", userSchema);
}

export default UserModel;

