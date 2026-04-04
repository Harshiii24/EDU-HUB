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
        [Authorize(Roles="Educator")]
        public async Task<ActionResult<IEnumerable<Enrollment>>> GetAll()
        {
            var list = await _service.GetAllEnrollments();
            return Ok(list);
        }

        [HttpGet("{id}")]
        [Authorize(Roles="Student")]
        public async Task<ActionResult<Enrollment>> GetById(int id)
        {
            var result = await _service.GetEnrollmentById(id);
            if (result == null) return NotFound("Cannot find any enrollment");
            return Ok(result);
        }

        [HttpPost]
        [Authorize(Roles="Student")]
        public async Task<ActionResult> Add([FromBody] Enrollment enrollment)
        {
            var ok = await _service.AddEnrollment(enrollment);
            if (ok) return Ok("Enrollment added successfully");
            return StatusCode(500, "Failed to add enrollment");
        }

        [HttpPut("{id}")]
        [Authorize(Roles="Educator")]
        public async Task<ActionResult> Update(int id, [FromBody] Enrollment en)
        {
            var ok = await _service.UpdateEnrollment(id, en);
            if (!ok) return NotFound("Cannot find any enrollment");
            return Ok("Enrollment updated successfully");
        }

        [HttpDelete("{id}")]
        [Authorize(Roles="Student")]
        public async Task<ActionResult> Delete(int id)
        {
            var ok = await _service.DeleteEnrollment(id);
            if (!ok) return NotFound("Cannot find any enrollment");
            return Ok("Enrollment deleted successfully");
        }

        [HttpGet("user/{userId}")]
        [Authorize(Roles="Student")]
        public async Task<ActionResult<IEnumerable<Enrollment>>> ByUser(int userId)
        {
            var list = await _service.GetEnrollmentsByUserId(userId);
            return Ok(list);
        }

        [HttpGet("course/{courseId}")]
        [Authorize(Roles="Educator")]
        public async Task<ActionResult<IEnumerable<Enrollment>>> ByCourse(int courseId)
        {
            var list = await _service.GetEnrollmentsByCourseId(courseId);
            return Ok(list);
        }
    }
}