import app from "./app.js";
import connectDB from "./config/dbConnect.js";

connectDB().then(() => {
  app.listen(process.env.PORT, (req, res) => {
    console.log(`server is running on http://localhost:${process.env.PORT}`);
  });
});
