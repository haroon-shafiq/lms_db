import prisma from "../config/prisma.js";

const createEnrollment = async (data) => {
    const { student_id, course_id } = data;
    return await prisma.enrollment.create({
        data: {
            student_id,
            course_id
        }
    })
}

const getEnrollments = async () => {
    return await prisma.enrollment.findMany();
}

const deleteEnrollment = async (id) => {
    return await prisma.enrollment.delete({
        where: { id }
    })
}

export { createEnrollment, getEnrollments, deleteEnrollment };
