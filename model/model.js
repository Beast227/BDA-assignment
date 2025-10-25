const mongoose = require("mongoose");

const saleSchema = new mongoose.Schema({
  saleId: String,
  customerId: String,
  product: {
    id: String,
    name: String,
    category: String
  },
  quantity: Number,
  price: Number,
  total: Number,
  date: Date,
  paymentMode: String
});

const Sale = mongoose.model('Sale', saleSchema);

module.exports = Sale;