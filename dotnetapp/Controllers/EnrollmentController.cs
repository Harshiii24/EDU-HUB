using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using dotnetapp.Exceptions;
using dotnetapp.Models;
using dotnetapp.Services;

namespace dotnetapp.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class EnrollmentController : ControllerBase
    {
        private readonly EnrollmentService _enrollmentService;

        public EnrollmentController(EnrollmentService enrollmentService)
        {
            _enrollmentService = enrollmentService;
        }


        [HttpGet]
        public async Task<ActionResult<IEnumerable<Enrollment>>> GetAllEnrollments()
        {
            try
            {
                var enrollments = await _enrollmentService.GetAllEnrollments();
                return Ok(enrollments);
            }
            catch (CourseException ex)
            {
                return StatusCode(500, $"Server error: {ex.Message}");
            }
        }

        [HttpGet("{enrollmentId}")]
        public async Task<ActionResult<Enrollment>> GetEnrollmentById(int enrollmentId)
        {
            try
            {
                var enrollment = await _enrollmentService.GetEnrollmentById(enrollmentId);
                if (enrollment == null)
                    return NotFound("Cannot find any enrollment.");

                return Ok(enrollment);
            }
            catch (CourseException ex)
            {
                return StatusCode(500, $"Server error: {ex.Message}");
            }
        }


        [HttpPost]
        public async Task<ActionResult> AddEnrollment([FromBody] Enrollment enrollment)
        {
            try
            {
                if (enrollment == null)
                    return BadRequest("Invalid enrollment data.");

                var success = await _enrollmentService.AddEnrollment(enrollment);

                if (success)
                    return Ok("Enrollment added successfully.");
                else
                    return StatusCode(500, "Failed to add enrollment.");
            }
            catch (CourseException ex)
            {
                return StatusCode(500, $"Server error: {ex.Message}");
            }
        }


        [HttpPut("{enrollmentId}")]
        public async Task<ActionResult> UpdateEnrollment(int enrollmentId, [FromBody] Enrollment enrollment)
        {
            try
            {
                if (enrollment == null)
                    return BadRequest("Invalid enrollment data.");

                var success = await _enrollmentService.UpdateEnrollment(enrollmentId, enrollment);

                if (success)
                    return Ok("Enrollment updated successfully.");
                else
                    return NotFound("Cannot find any enrollment.");
            }
            catch (CourseException ex)
            {
                return StatusCode(500, $"Server error: {ex.Message}");
            }
        }

        [HttpDelete("{enrollmentId}")]
        public async Task<ActionResult> DeleteEnrollment(int enrollmentId)
        {
            try
            {
                var success = await _enrollmentService.DeleteEnrollment(enrollmentId);

                if (success)
                    return Ok("Enrollment deleted successfully.");
                else
                    return NotFound("Cannot find any enrollment.");
            }
            catch (CourseException ex)
            {
                return StatusCode(500, $"Server error: {ex.Message}");
            }
        }


        [HttpGet("course/{courseId}")]
        public async Task<ActionResult<IEnumerable<Enrollment>>> GetEnrollmentsByCourseId(int courseId)
        {
            try
            {
                var enrollments = await _enrollmentService.GetEnrollmentsByCourseId(courseId);

                if (enrollments == null || !enrollments.Any())
                    return NotFound("No enrollments found.");

                return Ok(enrollments);
            }
            catch (CourseException ex)
            {
                return StatusCode(500, $"Server error: {ex.Message}");
            }
        }


        [HttpGet("user/{userId}")]
        public async Task<ActionResult<IEnumerable<Enrollment>>> GetEnrollmentsByUserId(int userId)
        {
            try
            {
                var enrollments = await _enrollmentService.GetEnrollmentsByUserId(userId);
                if (enrollments == null || !enrollments.Any())
                    return NotFound("No enrollments found for this user.");

                return Ok(enrollments);
            }
            catch (CourseException ex)
            {
                return StatusCode(500, $"Internal Server Error: {ex.Message}");
            }
        }
    }
}