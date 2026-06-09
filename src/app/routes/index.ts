import { Router } from "express";
import { specialtyRoutes } from "../module/specialty/specialty.routes";

const router = Router();

router.use("/specialities", specialtyRoutes);

export const indexRoutes = router;