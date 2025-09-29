const express = require("express");
const mongoose = require("mongoose");
const User = require("./models/User");

const app = express();
const PORT = 3000;
// hello
app.use(express.json());
mongoose
  .connect("mongodb://ahhhahvhashvhajdhakn/userdb")
  .then(() => console.log("mongodb connected"))
  .catch((err) => console.log(err));

// CREATE USER
app.post("/users", async (rew, res) => {
  try {
    const { name, age } = req.body;
    const user = new User({ name, age });
    await user.save();
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get("/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// update User by id
app.post("/users/:id", async (req, res) => {
  try {
    const { name, age } = req.body;
    const upadateUser = await User.findByIdAndUpdate(
      req.params.id,
      { name, age },
      { new: true, runValidators: true }
    );
  } catch (error) {}
});
//Delete User by ID
app.delete("/users/:id", async (req, res) => {
  try {
    const deletUser = await User.findByIdAndDelete(req, params.id);
    if (!deletUser) return res.status(404).json({ error: "user not found" });
    res.json({ messge: "User deleted" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.listen(PORT, () => console.log(`server is running on ${PORT}`));
