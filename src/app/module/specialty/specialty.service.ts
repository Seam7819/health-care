import { Speciality } from "../../../generated/prisma/client";
import { prisma } from "../../lib/prisma";

const createSpecialty = async (payLoad : Speciality): Promise<Speciality> => {
    // Implementation for creating a specialty
    const specialty = await prisma.speciality.create({
        data: payLoad
    })
    return specialty;
}

const getAllSpecialties = async (): Promise<Speciality[]> => {{
    // Implementation for getting all specialties
    const specialties = await prisma.speciality.findMany();
    return specialties; 
}
}

const deleteSpecialty = async (id: string): Promise<Speciality> => {
    // Implementation for deleting a specialty
    const specialty = await prisma.speciality.delete({
        where: { id }
    });
    return specialty;
}

export const specialtyService = {
    createSpecialty,
    getAllSpecialties,
    deleteSpecialty
}   