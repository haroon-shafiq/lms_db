import * as StudentService from "../services/students.service.js";
import asyncHandler from "../../utils/asyncHandler.js";
import { successResponse, errorResponse } from "../../utils/apiResponse.js";
const createStudent = asyncHandler(async (req, res) => {
  const { name, email, gender } = req.body;
  if(!email || !name || !gender){
    return errorResponse(res,400,"All fields are required")
  }
  const data = {name,email,gender}
  const student = await StudentService.createStudent(data);
  successResponse(res,201,"Student created successfully",student);
});

const getAllStudents = asyncHandler(async (req,res) => {
    const students = await StudentService.getAllStudents();
    if(!students){
        return errorResponse(res,404,"Students not found")
    }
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
        const id = parseInt(req.params.id, 10);
        const {name,gender} = req.body;
        const data = {name,gender}
        const student = await StudentService.updateStudent(id,data);
        if(!student){
            return errorResponse(res,404,"Student not found")
        }
        successResponse(res,200,"Student updated successfully",student)
})
const deleteStudent = asyncHandler  (async (req,res) => {
        const {id} = req.params;
        console.log("Type of id is:",typeof(id));
        const student = await StudentService.deleteStudent(id);
        if(!student){
            return errorResponse(res,404,"Student not found")
        }
        successResponse(res,200,"Student deleted successfully")
})
export {createStudent,getAllStudents,getStudentById,updateStudent,deleteStudent}