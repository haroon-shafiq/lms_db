import Prima from "../config/prisma.js";
const createTeaching = async (data) => {
    const { course_id, teacher_id } = data;
    const teaching = await Prima.teaching.create({
        data: {
            course_id,
            teacher_id,
        }
    })
    return teaching;
}

const getAllTeachings = async () => {
    const teachings = await Prima.teaching.findMany({})
    return teachings;
}

const deleteTeaching = async (id) => {
    const teaching = await Prima.teaching.delete({
        where: {
            id,
        }
    })
    return teaching;
}

export { createTeaching, getAllTeachings, deleteTeaching }