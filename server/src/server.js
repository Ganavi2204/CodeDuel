
require("dotenv").config();

const app = require("./app");
const { PORT } = require("./config/env");

app.listen(PORT, () => {
  console.log(`CodeDuel server running on port ${PORT}`);
});
