import prisma from "../config/prisma.js";

const createCourse = async (data) => {
    console.log("data",data)
    return await prisma.course.create({
        data:{
            name:data.name,
            class_id:data.class_id
        }
    })
}

const getCourses = async () => {
    return await prisma.course.findMany();
}

const updateCourse = async (id,data) => {
    console.log("data",data)
    return await prisma.course.update({
        where:{id},
        data:{
            name:data.name,
            class_id:data.class_id
        }
    })
}

const deleteCourse = async (id) => {
    return await prisma.course.delete({
        where:{id}
    })
}

export {createCourse, getCourses, updateCourse, deleteCourse};