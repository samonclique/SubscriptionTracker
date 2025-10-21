import { Router } from "express";
import { validateSubscription } from "../middlewares/validation.middleware.js";
import { authorize } from "../middlewares/auth.middleware.js";
import { createSubscription, getAllSubscriptions, getSubscriptionById, updateSubscriptionById, deleteSubscriptionById, getUpcomingRenewals } from "../controllers/subscription.controller.js";   

const subscriptionRouter = Router();

// Create a new subscription
subscriptionRouter.post("/", authorize, validateSubscription, createSubscription);

// Get all subscriptions
subscriptionRouter.get("/", authorize, getAllSubscriptions);

// Get a subscription by ID
subscriptionRouter.get("/:id", authorize, getSubscriptionById);

subscriptionRouter.get("/user/:Id", authorize, getAllSubscriptionsByUserId);

// Update a subscription by ID
subscriptionRouter.put("/:id", authorize, validateSubscription, updateSubscriptionById);

// Delete a subscription by ID
subscriptionRouter.delete("/:id", authorize, deleteSubscriptionById);

subscriptionRouter.put("/:id/renew", authorize, renewSubscriptionById);

subscriptionRouter.put("/:id/cancel", authorize, cancelSubscription);

subscriptionRouter.get("/upcoming-renewals", authorize, getUpcomingRenewals);

export default subscriptionRouter;

