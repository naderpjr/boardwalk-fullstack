import { Schema, model, Document } from 'mongoose';
import bcrypt from 'bcryptjs';

export interface IUSer extends Document {
    username: string;
    email: string;
    password: string;
    comparePassword(cnndidate: string): Promise<boolean>;
}

const userSchema = new Schema<IUSer>(
    {
        username: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true,
        },
        password: {
            type: String,
            required: true,
        }
    }, { timestamps: true }
)

userSchema.pre('save', async function (next) {
    if (!this.isModified("password")) return;

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.comparePassword = function (candidate: string) {
    return bcrypt.compare(candidate, this.password);
};

export const User = model<IUSer>("User", userSchema);