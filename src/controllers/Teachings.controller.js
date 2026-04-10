import * as TeachingService from "../services/Teachings.service.js"
import asyncHandler from "../utils/asyncHandler.js";
import { errorResponse, successResponse } from "../utils/apiResponse.js";

const createTeaching = asyncHandler(async (req, res) => {
    const teacherId = parseInt(req.body.teacher_id, 10);
    const courseId = parseInt(req.body.course_id, 10);
    const data = { teacher_id: teacherId, course_id: courseId };
    console.log("data in teaching method", data)
    const teaching = await TeachingService.createTeaching(data);
    if (!teaching) {
        return errorResponse(res, 500, "Failed to create teaching");
    }
    successResponse(res, 201, "Teaching created successfully", teaching);
})

const getAllTeachings = asyncHandler(async (req, res) => {
    const teachings = await TeachingService.getAllTeachings();
    if (!teachings) {
        return errorResponse(res, 500, "Failed to fetch teachings");
    }
    successResponse(res, 200, "Teachings fetched successfully", teachings);
})

const deleteTeaching = asyncHandler(async (req, res) => {
    const teaching = await TeachingService.deleteTeaching(req.params.id);
    if (!teaching) {
        return errorResponse(res, 500, "Failed to delete teaching");
    }
    successResponse(res, 200, "Teaching deleted successfully", teaching);
})

export { createTeaching, getAllTeachings, deleteTeaching }