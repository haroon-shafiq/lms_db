import * as ClassService from "../services/classes.service.js";
import asyncHandler from "../middlewares/asyncHandler.js";
import { successResponse, errorResponse } from "../../utils/apiResponse.js";
const createClass = asyncHandler(async (req,res) => {
    const {name,teacher_id} = req.body;
    const teacherId = parseInt(teacher_id, 10);
    const data = {name,Teacher:{connect:{id:teacherId}}}
    if(!name || !teacher_id){
        return errorResponse(res,400,"All fields are required")
    }
    const classData = await ClassService.createClass(data);
    successResponse(res,201,"Class created successfully",classData)
})

const getAllClasses = asyncHandler(async (req,res) => {
    const classes = await ClassService.getAllClasses();
    successResponse(res,200,"Classes fetched successfully",classes)
})

const getClassTeacher = asyncHandler(async (req,res) => {
    const id = parseInt(req.params.id, 10);
    const classData = await ClassService.getClassTeacher(id);
    if(!classData){
        return errorResponse(res,404,"Class not found")
    }
    successResponse(res,200,"Class fetched successfully",classData)
})

const getClassById = asyncHandler(async (req,res) => {
    const id = parseInt(req.params.id, 10);
    const classData = await ClassService.getClassById(id);
    if(!classData){
        return errorResponse(res,404,"Class not found")
    }
    successResponse(res,200,"Class fetched successfully", classData)
})

const updateClass = asyncHandler(async (req,res) => {
    const id = parseInt(req.params.id, 10);
    const {name,teacherId} = req.body;
    const data = {name,teacherId}
    const classData = await ClassService.updateClass(id,data);
    successResponse(res,200,"Class updated successfully",classData)
})

const deleteClass = asyncHandler(async (req,res) => {
    const id = parseInt(req.params.id, 10);
    await ClassService.deleteClass(id);
    successResponse(res,200,"Class deleted successfully")
})
export {createClass,getAllClasses,getClassTeacher,getClassById,updateClass,deleteClass}
