import { Response } from "express";

export const ok = (res: Response, data: any, message: string = "OK") => {
    res.status(200).json({
        status: "succes",
        message,
        data
    });
}

export const created = (res: Response, data: any, message: string = "created successfully") => {
    res.status(201).json({
        status: "success",
        message,
        data,
    });
}

export const error = (res: Response, message: string = "Something went wrong", statusCode: number = 500) => {
    res.status(statusCode).json({
        status: "error",
        message,
    });
};

export const notFound = (res: Response, message: string = "Resource not found") => {
    res.status(404).json({
        status: "error",
        message,
    });
};

export const noContent = (res: Response) => {
    res.status(204).send();
};
