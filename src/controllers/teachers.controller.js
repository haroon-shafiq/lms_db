import * as TeacherService from "../services/teachers.service.js";
import asyncHandler from "../utils/asyncHandler.js";
import { successResponse, errorResponse } from "../utils/apiResponse.js";

const createTeacher = asyncHandler(async (req, res) => {
    const { name, email, subject, gender } = req.body;
    const data = { name, email, subject, gender }
    if (!name || !email || !subject || !gender) {
        return errorResponse(res, 400, "All fields are required")
    }
    const teacher = await TeacherService.createTeacher(data);
    successResponse(res, 201, "Teacher created successfully", teacher)
})

const getAllTeachers = asyncHandler(async (req, res) => {
    const teachers = await TeacherService.getAllTeachers();
    if (!teachers) {
        return errorResponse(res, 404, "Teachers not found")
    }
    successResponse(res, 200, "Teachers fetched successfully", teachers)
})

const getTeacherById = asyncHandler(async (req, res) => {
    const id = parseInt(req.params.id, 10);
    const teacher = await TeacherService.getTeacherById(id);
    if (!teacher) {
        return errorResponse(res, 404, "Teacher not found")
    }
    successResponse(res, 200, "Teacher fetched successfully", teacher)
})

const updateTeacher = asyncHandler(async (req, res) => {
    const id = parseInt(req.params.id, 10);
    const { name, gender, subject } = req.body;
    const data = { name, gender, subject }
    const teacher = await TeacherService.updateTeacher(id, data);
    if (!teacher) {
        return errorResponse(res, 404, "Teacher not found")
    }
    successResponse(res, 200, "Teacher updated successfully", teacher)
})

const deleteTeacher = asyncHandler(async (req, res) => {
    const id = parseInt(req.params.id, 10);
    const teacher = await TeacherService.deleteTeacher(id);
    if (!teacher) {
        return errorResponse(res, 404, "Teacher not found")
    }
    successResponse(res, 200, "Teacher deleted successfully")
})

export { createTeacher, getAllTeachers, getTeacherById, updateTeacher, deleteTeacher }