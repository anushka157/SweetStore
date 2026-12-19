// require("dotenv").config();
// require("./config/auth");
// const express = require("express");
// const cors = require("cors");
// const path = require("path");
// const productRoutes = require("./routes/productRoutes");
// const userRoutes = require("./routes/userRoutes");
// const sellerRoutes = require("./routes/sellerRoutes");
// const orderRoutes = require("./routes/orderRoutes");
// const paymentRoutes = require("./routes/paymentRoutes");
// const adminRoutes = require("./routes/adminRoutes");
// const reviewRoutes = require("./routes/reviewRoutes");
// const deliveryPartnerRoutes = require("./routes/deliveryPartnerRoutes");
// const app = express();

// app.use(cors());
// app.use(express.json());
// app.get("/health", (req, res) => {
//   require("./config/db").query("SELECT 1", (error) => {
//     res.status(error ? 503 : 200).json({
//       status: error ? "database_unavailable" : "ok",
//       paymentsConfigured: Boolean(
//         process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET,
//       ),
//     });
//   });
// });
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));
// app.use("/", productRoutes);
// app.use("/", userRoutes);
// app.use("/", sellerRoutes);
// app.use("/", orderRoutes);
// app.use("/", paymentRoutes);
// app.use("/", adminRoutes);
// app.use("/", reviewRoutes);
// app.use("/", deliveryPartnerRoutes);
// // app.listen(5005, () => {
// //     console.log("Server running on port 5005");
// // });

// const frontendBuildPath = path.join(__dirname, "../frontend/build");
// <<<<<<< HEAD
// =======

// >>>>>>> dbe9eba (Fix login authentication)
// console.log("FRONTEND BUILD:", frontendBuildPath);

// app.use(express.static(frontendBuildPath));

// app.get(/.*/, (req, res) => {
//   res.sendFile(path.join(frontendBuildPath, "index.html"));
// });

// <<<<<<< HEAD
// app.get("/", (req, res) => {
//     res.sendFile(path.join(frontendBuildPath, "index.html"));
// });
// =======
// >>>>>>> dbe9eba (Fix login authentication)
// const PORT = process.env.PORT || 5005;

// app.listen(PORT, "0.0.0.0", () => {
//   console.log(`Server running on port ${PORT}`);
// });

require("dotenv").config();
console.log("SWEETSTORE BACKEND VERSION CHECK 123");
require("./config/auth");

const express = require("express");
const cors = require("cors");
const path = require("path");

const productRoutes = require("./routes/productRoutes");
const userRoutes = require("./routes/userRoutes");
const sellerRoutes = require("./routes/sellerRoutes");
const orderRoutes = require("./routes/orderRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const adminRoutes = require("./routes/adminRoutes");
const reviewRoutes = require("./routes/reviewRoutes");
const deliveryPartnerRoutes = require("./routes/deliveryPartnerRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// app.get("/health", (req, res) => {
//   require("./config/db").query("SELECT 1", (error) => {
//     res.status(error ? 503 : 200).json({
//       status: error ? "database_unavailable" : "ok",
//       paymentsConfigured: Boolean(
//         process.env.RAZORPAY_KEY_ID &&
//         process.env.RAZORPAY_KEY_SECRET
//       ),
//     });
//   });
// });
app.get("/health", (req, res) => {
  console.log("🔥 NEW HEALTH ROUTE IS RUNNING");
  const db = require("./config/db");

  db.query(
    "SELECT DATABASE() AS db_name, @@hostname AS db_host",
    (error, results) => {
      if (error) {
        console.error("HEALTH DATABASE ERROR:", error.message);

        return res.status(503).json({
          status: "database_unavailable"
        });
      }

      console.log("HEALTH DATABASE RESULT:", results);

      return res.status(200).json({
        status: "ok",
        database: results[0].db_name,
        paymentsConfigured: Boolean(
          process.env.RAZORPAY_KEY_ID &&
          process.env.RAZORPAY_KEY_SECRET
        )
      });
    }
  );
});
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/", productRoutes);
app.use("/", userRoutes);
app.use("/", sellerRoutes);
app.use("/", orderRoutes);
app.use("/", paymentRoutes);
app.use("/", adminRoutes);
app.use("/", reviewRoutes);
app.use("/", deliveryPartnerRoutes);

const frontendBuildPath = path.join(__dirname, "../frontend/build");

console.log("FRONTEND BUILD:", frontendBuildPath);

app.use(express.static(frontendBuildPath));

app.get(/.*/, (req, res) => {
  res.sendFile(path.join(frontendBuildPath, "index.html"));
});

const PORT = process.env.PORT || 5005;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
