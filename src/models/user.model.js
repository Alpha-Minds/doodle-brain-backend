import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  points: {
    type: Number,
    default: 0,
  },

  coins: {
    type: Number,
    default: 0,
  },

  inventoryItems: [{ type: mongoose.Schema.Types.ObjectId, ref: "Item" }],

  equippedCharacter: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Item",
    required: true,
  },

  equippedWeapon: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Item",
    default: null,
  },
});

export const userModel = mongoose.model("user", userSchema);
