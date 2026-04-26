const mongoose = require("mongoose");

// TODO (Lab Task): Add a new field to this schema
// Example fields you could add: category, quantity, priority, status, tags
// Make sure to update the routes and frontend after adding your field

const itemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Item name is required"],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price cannot be negative"],
    },
    inStock: {
      type: Boolean,
      default: true,
    },
    category:{
      type:String,
      default:"General",
      enum:["General","Electronics","Clothing","Books","Other"],
      trim:true,
    },
    serialNo:{
      type:Number,
      unique:true,
    }
    // ========================
    // ADD YOUR NEW FIELD HERE
    // ========================
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Item", itemSchema);
