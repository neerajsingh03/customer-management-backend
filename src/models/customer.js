import mongoose,{Schema} from "mongoose";

const customerSchema = new Schema(
  {
    firstName: {
      type: String,
      required: [true, "First Name is required"],
      trim: true,
    },
    lastName: {
      type: String,
      required: [true, "Last Name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        "Please fill a valid email address",
      ],
    },
    contactNumber: {
      type: String,
      required: [true, "Contact Number is required"],
      trim: true,
    },
    membershipId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Membership",
      required: [true, "Membership is required"],
    },
    status: {
      type: String,
      enum: ["Gold", "Diamond"],
      required: [true, "Status is required"],
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Customer", customerSchema);
