import { Request, Response, NextFunction } from "express";
import { db } from "../models/supabaseModel";

export const newApplication = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { company, position, link, date_applied } = req.body;
        if (!company || !position || !link || !date_applied) {
            return res.status(400).json({ message: 'All information required!'})
        }

        const text = `
            INSERT INTO applications (company, position, link, date_applied)
            VALUES ($1, $2, $3, $4)
            RETURNING id, company
        `;

        const values = [company, position, link, date_applied]

        const result = await db.query(text, values)
        res.locals.application = result.rows[0]
        return next()
    } catch (error: any) {
        return next({
            log: `Error in auth/register controller: ${error.message}`,
            message: 'Error registering user!',
            status: 400
        })
    }
}