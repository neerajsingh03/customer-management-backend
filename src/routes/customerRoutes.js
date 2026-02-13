import express from "express";
import {
  getAllCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} from "../controllers/customerController.js";

const router = express.Router();

// GET all customers
router.get("/", getAllCustomers);

// GET single customer
router.get("/:id", getCustomerById);

// POST create customer
router.post("/", createCustomer);

// PUT update customer
router.put("/:id", updateCustomer);

// DELETE customer
router.delete("/:id", deleteCustomer);

export default router;
