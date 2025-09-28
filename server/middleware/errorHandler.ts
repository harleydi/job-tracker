import express, { Request, Response, NextFunction } from 'express'

export interface CustomError {
    status: number;
    log: string;
    message: string;
}

export const errorHandler = (
    err: CustomError | Error,
    req: Request,
    res: Response,
    next: NextFunction
) => {
    console.error(err);
    res.status(500).json({
        message: err.message || 'Internal Service Error'
    })
}