import { Router } from "express";
import { newApplication } from "../controllers/applicationController";

const router = Router()

router.post('/new', newApplication, (req, res) => {
    return res.status(200).json(res.locals.application)
})

export default router