import { Router } from "express";
import { getAllMemberships } from "../controllers/membershipController.js";
const router = Router()
router.get("/",getAllMemberships)
export default router