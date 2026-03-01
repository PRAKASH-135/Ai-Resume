const express = require("express");
const userModel = require("../models/userModel");
const authController = require("../Controller/authController");

const Router = express.Router();


// user auth routes
Router.post("/register",authController.registerUser);
Router.post("/login",authController.LoginUser);
Router.get("/logout",authController.LogoutUser);








module.exports = Router;

