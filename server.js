const express = require("express");
const app = express();
const userR = require("./routes/user.route");
const walletR = require("./routes/wallet.route");


app.use(express.json());

app.use("/users", userR);
app.use("/wallets", walletR);

const port = 1000;
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
})