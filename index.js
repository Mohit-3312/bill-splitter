import app from "./app.js";
import connectDB from "./config/dbConnect.js";
const port = process.env.PORT || 3000;
connectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`server is running on http://localhost:${port}`);
    });
  })
  .catch((error) => {
    console.log("error while conneting to db:", error);
    process.exit(1);
  });
