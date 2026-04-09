import prisma from "../config/prisma.js";

const createTeacher = async (data) => {
    return await prisma.teacher.create({
        data
    })
}

const getAllTeachers = async () => {
    return await prisma.teacher.findMany()
}

const getTeacherById = async (id) => {
    return await prisma.teacher.findUnique({
        where: { id }
    })
}
const updateTeacher = async (id,data) => {
    return await prisma.teacher.update({
        where:{id},
        data
    })
}

const deleteTeacher = async (id) => {
    return await prisma.teacher.delete({
        where:{id}
    })
}
export {createTeacher,getAllTeachers,getTeacherById,updateTeacher,deleteTeacher}