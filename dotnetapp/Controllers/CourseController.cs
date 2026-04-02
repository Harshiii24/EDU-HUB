using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using dotnetapp.Models;
using dotnetapp.Services;
using dotnetapp.Exceptions;

namespace dotnetapp.Controllers
{
    [ApiController]
    [Route("api/course")]
    public class CourseController : ControllerBase
    {
        private readonly CourseService _courseService;

        public CourseController(CourseService courseService)
        {
            _courseService = courseService;
        }

        [HttpGet]
        [Authorize(Roles="Educator,Student")]
        public async Task<ActionResult<IEnumerable<Course>>> GetAllCourses()
        {
            var courses = await _courseService.GetAllCourses();
            return Ok(courses);
        }

        [HttpGet("{courseId}")]
        public async Task<ActionResult<Course>> GetCourseById(int courseId)
        {
            var course = await _courseService.GetCourseById(courseId);
            if (course == null) return NotFound("Cannot find any course");
            return Ok(course);
        }

        [HttpPost]
        [Authorize(Roles = "Educator,Student")]
        public async Task<ActionResult> AddCourse([FromBody] Course course)
        {
            try
            {
                bool added = await _courseService.AddCourse(course);
                if (added) return Ok("Course added successfully");
                return StatusCode(500, "Failed to add course");
            }
            catch (CourseException ex) { return StatusCode(500, ex.Message); }
        }

        [HttpPut("{courseId}")]
        [Authorize(Roles="Educator")]
        public async Task<ActionResult> UpdateCourse(int courseId, [FromBody] Course course)
        {
            try
            {
                var updated = await _courseService.UpdateCourse(courseId, course);
                if (!updated) return NotFound("Cannot find any course");
                return Ok("Course updated successfully");
            }
            catch (CourseException ex) { return StatusCode(500, ex.Message); }
        }

        [HttpDelete("{courseId}")]
        [Authorize(Roles="Educator")]
        public async Task<ActionResult> DeleteCourse(int courseId)
        {
            try
            {
                var deleted = await _courseService.DeleteCourse(courseId);
                if (!deleted) return NotFound("Cannot find any course");
                return Ok("Course deleted successfully");
            }
            catch (CourseException ex) { return StatusCode(500, ex.Message); }
        }
    }
    }