import express from "express";

import userRoutes from '../../src/Module/User/user.Routes.js'
import {getAllData} from '../../getData.js'

const router = express.Router();
router.use("/user", userRoutes);

router.use("/getData" , getAllData)

export default router;
