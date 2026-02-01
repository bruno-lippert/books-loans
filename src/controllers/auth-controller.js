require("dotenv").config();
const usersModel = require("../models/users-model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const HttpError = require("../errors/HttpError");

module.exports = {
  // POST /auth/register
  register: (req, res) => {
    const { name, email, password } = req.body;

    if (
      typeof name !== "string" ||
      !name ||
      typeof email !== "string" ||
      !email ||
      typeof password !== "string" ||
      !password
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const userAlreadyExists = usersModel.getUserByEmail(email);
    if (userAlreadyExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const newUser = usersModel.createUser(name, email, password);
    return res.status(201).json({ ...newUser, password: undefined });
  },

  // POST /auth/login
  login: (req, res) => {
    const { email, password } = req.body;

    if (
      typeof email !== "string" ||
      !email ||
      typeof password !== "string" ||
      !password
    ) {
      throw new HttpError(400, "All fields are required");
    }

    const user = usersModel.getUserByEmail(email);
    if (!user) {
      throw new HttpError(404, "User not found");
    }

    const isValidPassword = bcrypt.compareSync(password, user.password);
    if (!isValidPassword) {
      throw new HttpError(401, "Invalid credentials");
    }

    const payload = {
      id: user.id,
      email: user.email,
    };
    const token = jwt.sign(payload, process.env.JWT_KEY, { expiresIn: "1d" });

    return res.status(200).json({ token });
  },
};
