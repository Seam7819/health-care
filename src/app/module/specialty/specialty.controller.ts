import { Request, Response } from "express";
import { specialtyService } from "./specialty.service";
import { catchAsync } from "../../shared/catchAsync";

const createSpecialty = catchAsync(
    async (req:Request, res:Response) =>{
        const payLoad = req.body;
            const specialty = await specialtyService.createSpecialty(payLoad);
            res.status(201).json({
                success: true,
                message: "Specialty created successfully",
                data: specialty
            });
        }
)



const getAllSpecialties = catchAsync(
    async(req: Request,res:Response)=>{
        const specialties = await specialtyService.getAllSpecialties();
        res.status(200).json({
            success: true,
            message: "Specialties retrieved successfully",
            data: specialties
        });
    }
)

const deleteSpecialty = catchAsync(
    async(req:Request, res: Response) =>{
        const {id} = req.params;
        const result = await specialtyService.deleteSpecialty(id as string);
        res.status(200).json({
            success: true,
            message: "Specialty deleted successfully",
            data: result
        });
    }
)

export const specialtyController = {
    createSpecialty,
    getAllSpecialties,
    deleteSpecialty
}
