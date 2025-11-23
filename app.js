// Import dependencies
const express = require("express");
const app = express();

// Import routers and handlers
const userRouter = require("./routes/userRouter");
const {
  getAllTours,
  getTourById,
  createTour,
  updateTour,
  deleteTour,
} = require("./tourHandlers.js");

// Middleware to parse JSON
app.use(express.json());

// ROUTES
// User routes
app.use("/users", userRouter);

// Tour routes
app.get("/tours", getAllTours);
app.post("/tours", createTour);
app.get("/tours/:tourId", getTourById);
app.put("/tours/:tourId", updateTour);
app.delete("/tours/:tourId", deleteTour);

// Start the server
const port = 4000;
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});