import type { NextFunction,Request,Response } from "express";
import jwt from "jsonwebtoken";
import {SECRET} from "./config.js"

export const userMiddleware=(req:Request,res:Response,next:NextFunction)=>{
    const header=req.headers["authorization"]
    const decoded=jwt.verify(header as string,SECRET)as { id: string };
    if(decoded){
       // @ts-ignore
        req.userId=decoded.id;1
       

        next();
    }else{
        res.status(403).json({
            message:"you are not logged in mahn!"
        })
    }
}

