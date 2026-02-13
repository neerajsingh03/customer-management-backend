import Customer from "../models/customer.js";
import Membership from "../models/membership.js";
import mongoose from "mongoose";

// fetch all customers
export const getAllCustomers = async (req, res, next) => {
  try {
    const list = await Customer.find().populate("membershipId", "name");

    return res.status(200).json({
      success: true,
      message: list.length ? "Customers fetched successfully" : "No customers found",
      data: list,
    });
  } catch (err) {
    next(err);
  }
};

// fetch one customer by id
export const getCustomerById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const customer = await Customer.findById(id).populate("membershipId", "name");
    if (!customer) {
      return res.status(404).json({ success: false, message: "Customer not found" });
    }
    return res.status(200).json({
      success: true,
      message: "Customer fetched successfully",
      data: customer,
    });
  } catch (err) {
    next(err);
  }
};

// add new customer
export const createCustomer = async (req, res, next) => {
  try {
    const { firstName, lastName, email, contactNumber, membershipId, status } = req.body;
    const customerExist = await Customer.findOne({email});
    if(customerExist){
        return res.status(400).json({ success: false, message: "Email already exists" });
    }
    // check membership exists
    const membership = await Membership.findById(membershipId);
    if (!membership) {
      return res.status(400).json({ success: false, message: "Membership not found" });
    }
    const newCustomer = await Customer.create({
      firstName,
      lastName,
      email,
      contactNumber,
      membershipId,
      status,
    });
    return res.status(201).json({
      success: true,
      message: "Customer added successfully",
      data: newCustomer,
    });
  } catch (err) {
    next(err);
  }
};

// update customer
export const updateCustomer = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    // Find customer
    const customer = await Customer.findById(id);
    if (!customer) {
      return res.status(404).json({ success: false, message: "Customer not found" });
    }
    customer.membershipId = updates.membershipId;

    delete updates.membershipId; 

    Object.assign(customer, updates);

    await customer.save();

    return res.status(200).json({
      success: true,
      message: "Customer updated successfully",
      data: customer,
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ success: false, message: "Email already exists" });
    }
    next(err);
  }
};

// delete customer
export const deleteCustomer = async (req, res, next) => {
  try {
    const { id } = req.params;
    const customer = await Customer.findById(id);
    if (!customer) {
      return res.status(404).json({ success: false, message: "Customer not found" });
    }

    await customer.deleteOne();

    return res.status(200).json({
      success: true,
      message: "Customer deleted successfully",
    });
  } catch (err) {
    next(err);
  }
};
