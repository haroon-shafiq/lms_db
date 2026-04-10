import * as  CoursesService from "../services/courses.service.js";
import asyncHandler from "../utils/asyncHandler.js";
import { errorResponse, successResponse } from "../utils/apiResponse.js";

const createCourse = asyncHandler(async (req, res) => {
    const { name, class_id } = req.body;
    const classId = parseInt(class_id, 10);
    const body = { name, class_id: classId };
    const course = await CoursesService.createCourse(body);
    if (!course) {
        return errorResponse(res, 400, "Course creation failed");
    }
    return successResponse(res, 201, "Course created successfully", course);
})

const getCourses = asyncHandler(async (req, res) => {
    const courses = await CoursesService.getCourses();
    if (!courses) {
        return errorResponse(res, 404, "Courses not found");
    }
    return successResponse(res, 200, "Courses fetched successfully", courses);
})

const updateCourse = asyncHandler(async (req, res) => {
    const { name } = req.body;
    const id = parseInt(req.params.id, 10);
    const body = { name };
    const course = await CoursesService.updateCourse(id, body);
    if (!course) {
        return errorResponse(res, 404, "Course not found");
    }
    return successResponse(res, 200, "Course updated successfully", course);
})

const deleteCourse = asyncHandler(async (req, res) => {
    // const {name,class_id} = req.body;
    // const classId = parseInt(class_id, 10);
    // const body = {name, class_id:classId};
    const id = parseInt(req.params.id, 10);
    const course = await CoursesService.deleteCourse(id);
    if (!course) {
        return errorResponse(res, 404, "Course not found");
    }
    return successResponse(res, 200, "Course deleted successfully");
})

export { createCourse, getCourses, updateCourse, deleteCourse };
