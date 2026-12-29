import mongoose from "mongoose";

const sectorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
});

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  sectors: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Sector",
    },
  ],
  agreeToTerms: {
    type: Boolean,
    required: true,
  },
});

const Sector = mongoose.model("Sector", sectorSchema);
const User = mongoose.model("User", userSchema);

export { Sector, User };
