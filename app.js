const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const postRoutes = require("./routes/postRoutes");

const app = express();

const PORT = process.env.PORT || 3000;
  const MONGODB_URI =
  "mongodb+srv://0992238024mk_db_user:3QRZX5hH0coS12bS@cluster0.ey0qb5w.mongodb.net/post_blog?retryWrites=true&w=majority&appName=Cluster0";

// MongoDB connection
mongoose
  .connect(MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err);
  });

// View engine setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/", postRoutes);

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
