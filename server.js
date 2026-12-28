const mongoose = require("mongoose");
const app = require("./app");

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/lab";

mongoose
  .connect(MONGO_URI)
  .then(() => app.listen(PORT, "0.0.0.0", () => console.log(`Listening on ${PORT}`)))
  .catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
