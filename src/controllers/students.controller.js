import * as StudentService from "../services/students.service.js";
import asyncHandler from "../middlewares/asyncHandler.js";
import { successResponse, errorResponse } from "../../utils/apiResponse.js";
const createStudent = asyncHandler(async (req, res) => {
  const { name, email, gender } = req.body;
  const data = {name,email,gender}
  const student = await StudentService.createStudent(data);
  successResponse(res,201,"Student created successfully",student);
});

const getAllStudents = asyncHandler(async (req,res) => {
    const students = await StudentService.getAllStudents();
    successResponse(res,200,"Students fetched successfully",students)
})

const getStudentById = asyncHandler(async (req,res) => {
    const id = parseInt(req.params.id, 10);
    console.log("Type of id is:",typeof(id));
    const student = await StudentService.getStudentById(id);
        if(!student){
            return errorResponse(res,404,"Student not found")
        }
        successResponse(res,200,"Student fetched successfully",student)
    })

const updateStudent = asyncHandler(async (req,res) => {
    try {
        const id = parseInt(req.params.id, 10);
        const {name,gender} = req.body;
        const data = {name,gender}
        const student = await StudentService.updateStudent(id,data);
        successResponse(res,200,"Student updated successfully",student)
    } catch (error) {
        errorResponse(res,500,error.message)
    }
})
const deleteStudent = asyncHandler  (async (req,res) => {
    try {
        const {id} = req.params;
        console.log("Type of id is:",typeof(id));
        await StudentService.deleteStudent(id);
        successResponse(res,200,"Student deleted successfully")
    } catch (error) {
        errorResponse(res,500,error.message)
    }
})
export {createStudent,getAllStudents,getStudentById,updateStudent,deleteStudent}