import express from "express";
import { getAllUsers, loginUser, registerUser } from "../controllers/userController.js";

const userRouter = express.Router();


userRouter.route("/users").get(getAllUsers);
userRouter.route("/register").post(registerUser);
userRouter.route("/login").post(loginUser);


export default userRouter ;