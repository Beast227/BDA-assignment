const express =  require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Sale = require("./model/model");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect(process.env.MONGODB_URI).then(() => console.log('MongoDB Connected'));

// // Insert sample data (one-time route)
// app.get('/seed', async (req, res) => {
//   const products = [
//     { id: "P01", name: "Smartphone", category: "Electronics", price: 15000 },
//     { id: "P02", name: "Laptop", category: "Electronics", price: 50000 },
//     { id: "P03", name: "T-shirt", category: "Clothing", price: 500 },
//     { id: "P04", name: "Shoes", category: "Footwear", price: 2000 },
//     { id: "P05", name: "Watch", category: "Accessories", price: 3000 }
//   ];

//   const customers = ["C101", "C102", "C103", "C104"];
//   const paymentModes = ["UPI", "Credit Card", "Cash", "Wallet"];

//   let data = [];
//   for (let i = 0; i < 1000; i++) {
//     const product = products[Math.floor(Math.random() * products.length)];
//     const quantity = Math.floor(Math.random() * 5) + 1;
//     const total = product.price * quantity;
//     const date = new Date(2025, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28));
//     data.push({
//       saleId: "S" + (1000 + i),
//       customerId: customers[Math.floor(Math.random() * customers.length)],
//       product: {
//         id: product.id,
//         name: product.name,
//         category: product.category
//       },
//       quantity,
//       price: product.price,
//       total,
//       date,
//       paymentMode: paymentModes[Math.floor(Math.random() * paymentModes.length)]
//     });
//   }

//   await Sale.insertMany(data);
//   res.send("Seeded 1000 sales records!");
// });


app.get('/analytics/category-sales', async(req, res) => {
    const result = await Sale.aggregate([
        { $group: { _id: "$product.category", totalSales: { $sum: "$total" }, count: { $sum: 1 } } },
        { $sort: { totalSales: -1 } }
    ]);
    res.status(200).json(result);
});

app.get('/analytics/top-products', async(req, res) => {
    const result = await Sale.aggregate([
        { $group: { _id: "$product.name", totalSold: { $sum: "$quantity" } } },
        { $sort: { totalSold: -1 } },
        { $limit: 5 }
    ]);
    res.status(200).json(result);
});

app.get('/analytics/payment-modes', async(req, res) => {
    const result = await Sale.aggregate([
        { $group: { _id: "$paymentMode", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
    ]);
    res.status(200).json(result);
});

app.get('/analytics/monthly-revenue', async(req, res) => {
    const result = await Sale.aggregate([
        { $group: { _id: { $month: "$date" }, revenue: { $sum: "$total" } } },
        { $sort: { "_id": -1 } },
    ]);
    res.status(200).json(result);
});



app.listen(3000, () => console.log("Sever running at port 3000"));