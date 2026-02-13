import { Router } from "express";
import membershipRoutes from "./membershipRoutes.js";
import customerRoutes  from "./customerRoutes.js";
const router = Router()
router.use("/memberships",membershipRoutes)
router.use("/customers",customerRoutes)
export default router