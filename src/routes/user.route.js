import { validateUser } from "../middlewares/validation.middleware";
import { authorize } from "../middlewares/auth.middleware.js";
import { createUser, getAllUsers, getUserById, updateUserById, deleteUserById } from "../controllers/user.controller";

import { Router } from "express";
const userRouter = Router(); 

// Create a new user
userRouter.post("/", validateUser, createUser);

// Get all users
userRouter.get("/", authorize, getAllUsers);

// Get a user by ID
userRouter.get("/:id", authorize, getUserById);

// Update a user by ID
userRouter.put("/:id", authorize, validateUser, updateUserById);

// Delete a user by ID
userRouter.delete("/:id", deleteUserById);


export default userRouter;