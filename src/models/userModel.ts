import { Document, Schema, model } from "mongoose";
import { IRole, roleSchema } from "./roleModel"; // <-- Importa también el schema

export interface IDevice {
  deviceId: string;
  deviceName?: string;
  token: string;
  lastLogin: Date;
}

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: IRole[];
  devices: IDevice[];
  creationDate: Date;
  deleteDate?: Date;
  status: boolean;
}

const userSchema = new Schema<IUser>({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: [roleSchema],
    required: true,
    validate: [
      {
        validator: (array: any[]) => array.length > 0,
        message: "The user must have at least one role",
      },
    ],
  },
  devices: [
    {
      deviceId: {
        type: String,
        required: true,
      },
      deviceName: {
        type: String,
      },
      token: {
        type: String,
        required: true,
      },
      lastLogin: {
        type: Date,
        default: Date.now,
      },
    },
  ],
  creationDate: {
    type: Date,
    default: Date.now,
  },
  deleteDate: {
    type: Date,
  },
  status: {
    type: Boolean,
    default: true,
  },
});

export const User = model<IUser>("User", userSchema, "user");
