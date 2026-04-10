import * as EnrollmentService from "../services/enrollments.service.js";
import asyncHandler from "../utils/asyncHandler.js";
import { errorResponse, successResponse } from "../utils/apiResponse.js";
const createEnrollment = asyncHandler(async (req, res) => {
    const { student_id, course_id } = req.body;
    const studentId = parseInt(student_id, 10);
    const teacherId = parseInt(course_id, 10);
    const data = { student_id: studentId, course_id: teacherId };

    const enrollment = await EnrollmentService.createEnrollment(data);
    if (!enrollment) {
        return errorResponse(res, 400, "Enrollment failed");
    }
    return successResponse(res, 201, "Enrollment created successfully", enrollment);
})
const getEnrollments = asyncHandler(async (req, res) => {
    const enrollments = await EnrollmentService.getEnrollments();
    if (!enrollments) {
        return errorResponse(res, 404, "Enrollments not found");
    }
    return successResponse(res, 200, "Enrollments fetched successfully", enrollments);
})
const deleteEnrollment = asyncHandler(async (req, res) => {
    const id = parseInt(req.params.id, 10);
    const enrollment = await EnrollmentService.deleteEnrollment(id);
    if (!enrollment) {
        return errorResponse(res, 404, "Enrollment not found");
    }
    return successResponse(res, 200, "Enrollment deleted successfully");
})

export { createEnrollment, getEnrollments, deleteEnrollment }