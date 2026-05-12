const { required } = require("joi");
const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  image: {
    url:String,
    filename:String,
  },
  price:{
    type:Number,
    required: true,
    min : 0,
  },
  location:{
    type:String,
    required: true,
  },
  country:{
    type: String,
    required: true,
  },
  // NEW: Digital Nomad & Work-Friendly Fields
  internetSpeed: {
    type: String,
    enum: ["Slow (<10 Mbps)", "Average (10-50 Mbps)", "Fast (50-100 Mbps)", "Ultra Fast (>100 Mbps)"],
  },
  workspaceType: {
    type: String,
    enum: ["None", "Desk only", "Private Office", "Co-working Space", "Dedicated Home Office"],
    default: "None",
  },
  // NEW: AI Truth Score Fields
  aiTruthScore: {
    type: Number,
    min: 0,
    max: 100,
    default: null,
  },
  aiAuditDate: {
    type: Date,
  },
  aiVerified: {
    type: Boolean,
    default: false,
  },
  reviews: [
    {
        type: Schema.Types.ObjectId,
        ref:"Review",
    },
  ],
  owner : {
    type : Schema.Types.ObjectId,
    ref:"User",
  },
});

listingSchema.post("findOneAndDelete", async(listing)=> {
    if(listing) {
        await Review.deleteMany({_id : {$in: listing.reviews }});
    }
});

module.exports = mongoose.model("Listing", listingSchema);
