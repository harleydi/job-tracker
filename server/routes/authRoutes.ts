import { Router } from "express";
import { register } from "../controllers/authControllers";

const router = Router()

router.post('/register', register, (req, res) => {
    return res.status(200).json(res.locals.user)
})

export default router