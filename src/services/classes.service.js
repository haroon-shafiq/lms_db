import prisma from "../config/prisma.js";

const createClass = async (data) => {
    return await prisma.class.create({
        data
    })
}

const getAllClasses = async () => {
    return await prisma.class.findMany()
}

const getClassTeacher = async (id) => {
    return await prisma.class.findUnique({
        where: { id },
        include: {
            teacher: true
        }
    })
}

const getClassById = async (id) => {
    return await prisma.class.findUnique({
        where: { id }
    })
}
const updateClass = async (id,data) => {
    return await prisma.class.update({
        where:{id},
        data
    })
}

const deleteClass = async (id) => {
    return await prisma.class.delete({
        where:{id}
    })
}
export {createClass,getAllClasses,getClassTeacher,getClassById,updateClass,deleteClass}