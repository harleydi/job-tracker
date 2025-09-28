import { Request, Response, NextFunction } from "express";
import bcrypt from 'bcryptjs'
import { db } from "../models/supabaseModel";


export const register = async (req: Request, res: Response, next: NextFunction) => {
    console.log('hitting register controller')
    try {
        const { first_name, last_name, username, email, password } = req.body;
        if (!first_name || !last_name || !username || !email || !password ) {
            return res.status(400).json({ message: 'Please provide required information!'})
        }
        console.log(first_name, last_name, username, email, password)
        const hashedPassword = await bcrypt.hash(password, 10)
        console.log(hashedPassword)

        const text = `
            INSERT INTO users (first_name, last_name, username, email, password) 
            VALUES ($1, $2, $3, $4, $5)
            RETURNING id, username
        `;

        const values = [first_name, last_name, username, email, hashedPassword]
        console.log('About to execute query with values:', values)

        const result = await db.query(text, values)
        console.log('Database query successful, result:', result.rows[0]);
        res.locals.user = result.rows[0]
        return next()
    } catch (error: any) {
        return next({
            log: `Error in auth/register controller: ${error.message}`,
            message: 'Error registering user!',
            status: 400
        })
    }
}