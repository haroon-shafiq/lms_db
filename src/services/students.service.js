import prisma from "../config/prisma.js";

const createStudent = async (data) => {
    const { name, email, gender } = data;
    return await prisma.student.create({
        data: {
            name,
            email,
            gender
        }
    })
}

const getAllStudents = async () => {
    return await prisma.student.findMany()
}

const getStudentById = async (id) => {
    return await prisma.student.findUnique({
        where: { id }
    })
}

const updateStudent = async (id, data) => {
    return await prisma.student.update({
        where: { id },
        data
    })
}

const deleteStudent = async (id) => {
    return await prisma.student.delete({
        where: { id: Number(id) }
    })
}

export { createStudent, getAllStudents, getStudentById, updateStudent, deleteStudent }