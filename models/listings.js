const mongoose = require ("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
  title: String,
  description: String,
  image: {
    filename: String,
    url: {
      type: String,
      default: "https://www.pexels.com/search/hotel/",
    }
  },
  price: Number,
  location: String,
  country: String,
});


const listings = mongoose.model("listing", listingSchema);
module.exports = listings;