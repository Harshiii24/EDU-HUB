using Microsoft.AspNetCore.Mvc;
using dotnetapp.Models;
using dotnetapp.Services;
using Microsoft.AspNetCore.Authorization;

namespace dotnetapp.Controllers
{
    [ApiController]
    [Route("api/enrollment")]
    public class EnrollmentController : ControllerBase
    {
        private readonly EnrollmentService _service;

        public EnrollmentController(EnrollmentService service)
        {
            _service = service;
        }

        [HttpGet]
        [Authorize(Roles = "Educator")]
        public async Task<ActionResult<IEnumerable<Enrollment>>> GetAll()
        {
            var list = await _service.GetAllEnrollments();
            return Ok(list);
        }

        [HttpGet("{id}")]
        [Authorize(Roles = "Student")]
        public async Task<ActionResult<Enrollment>> GetById(int id)
        {
            var result = await _service.GetEnrollmentById(id);
            if (result == null) return NotFound("Cannot find any enrollment");
            return Ok(result);
        }

        [HttpPost]
        [Authorize(Roles = "Student")]
        public async Task<ActionResult> Add([FromBody] Enrollment enrollment)
        {
            if (enrollment == null || enrollment.UserId <= 0 || enrollment.CourseId <= 0)
                return BadRequest("Invalid enrollment data");

            var activeExists = await _service.IsActiveEnrollmentExists(enrollment.UserId, enrollment.CourseId);
            if (activeExists)
                return Conflict("Already enrolled or request already pending for this course");

            var existing = await _service.GetEnrollmentByUserAndCourse(enrollment.UserId, enrollment.CourseId);

            if (existing != null && existing.Status == "Rejected")
            {
                existing.Status = "Pending";
                existing.EnrollmentDate = DateTime.UtcNow;

                var okUpdate = await _service.UpdateEnrollment(existing.EnrollmentId, existing);
                if (okUpdate) return Ok("Enrollment requested again");
                return StatusCode(500, "Failed to re-request enrollment");
            }

            enrollment.EnrollmentDate = DateTime.UtcNow;
            if (string.IsNullOrWhiteSpace(enrollment.Status))
                enrollment.Status = "Pending";

            var ok = await _service.AddEnrollment(enrollment);
            if (ok) return Ok("Enrollment added successfully");
            return StatusCode(500, "Failed to add enrollment");
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "Educator")]
        public async Task<ActionResult> Update(int id, [FromBody] Enrollment en)
        {
            var ok = await _service.UpdateEnrollment(id, en);
            if (!ok) return NotFound("Cannot find any enrollment");
            return Ok("Enrollment updated successfully");
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "Student")]
        public async Task<ActionResult> Delete(int id)
        {
            var ok = await _service.DeleteEnrollment(id);
            if (!ok) return NotFound("Cannot find any enrollment");
            return Ok("Enrollment deleted successfully");
        }

        [HttpGet("user/{userId}")]
        [Authorize(Roles = "Student")]
        public async Task<ActionResult<IEnumerable<Enrollment>>> ByUser(int userId)
        {
            var list = await _service.GetEnrollmentsByUserId(userId);
            return Ok(list);
        }

        [HttpGet("course/{courseId}")]
        [Authorize(Roles = "Educator")]
        public async Task<ActionResult<IEnumerable<Enrollment>>> ByCourse(int courseId)
        {
            var list = await _service.GetEnrollmentsByCourseId(courseId);
            return Ok(list);
        }
    }
}