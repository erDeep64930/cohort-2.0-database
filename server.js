const app = require("./src/app"); // Apne app.js ka sahi path check kar lein
const connectToDb =require("./src/config/database")

require("dotenv").config()

// database connected


connectToDb()

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});

