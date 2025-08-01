const express = require("express");
const { userModel } = require("./models");
const { Keypair } = require("@solana/web3.js");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const app = express();
const PORT = 3000;
const JWT_SECRET = "6fd0e18a7f1c447cb84efbb1a15c2b8c09b4f1c9e94dc16361a8ad63c11b14fe";

app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.post("/api/v1/signup", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || username.length < 3) {
      return res.status(400).json({ error: "Username must be at least 3 characters" });
    }
    if (!password || password.length < 6) {
      return res.status(400).json({ error: "Password must be at least 6 characters" });
    }

    const existingUser = await userModel.findOne({ username });
    if (existingUser) {
      return res.status(400).json({ error: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const keyPair = Keypair.generate();

    await userModel.create({
      username,
      password: hashedPassword,
      publicKey: keyPair.publicKey.toString(),
      privateKey: Buffer.from(keyPair.secretKey).toString("base64"),
    });

    res.status(201).json({ message: keyPair.publicKey.toString() });

  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/api/v1/signin", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || username.length < 3 || !password || password.length < 6) {
      return res.status(400).json({ error: "Invalid username or password format" });
    }

    const user = await userModel.findOne({ username });
    if (!user) {
      return res.status(401).json({ error: "User not found" });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(401).json({ error: "Credentials are incorrect" });
    }

    const token = jwt.sign(
      { userId: user._id, username: user.username },
      JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({
      message: "Signed in successfully",
      token,
    });

  } catch (err) {
    console.error("Signin error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.post("/api/v1/txn/sign", (req, res) => {
    const serealizesTransaction = req.body.message;

  res.json({ message: "signed up successfully" });
});

app.post("/api/v1/txn", (req, res) => {
  res.json({ message: "signed up successfully" });
});

// Start the server
app.listen(PORT, () => {
  const now = new Date().toLocaleString();
  console.log(`🚀 Server is running on http://localhost:${PORT} (Started at: ${now})`);
}).on('error', (err) => {
  console.error("❌ Failed to start server:", err);
});
