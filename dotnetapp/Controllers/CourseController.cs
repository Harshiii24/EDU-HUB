using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using dotnetapp.Models;
using dotnetapp.Services;

using Microsoft.AspNetCore.Authorization;


namespace dotnetapp.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class CourseController : ControllerBase
    {
        
         private readonly CourseService _courseService;

    public CourseController(CourseService courseService)
    {
        _courseServi    ce = courseService;
    }

    // 1. GET ALL COURSES
    [HttpGet]
    [Authorize] 
    public async Task<ActionResult<IEnumerable<Course>>> GetAllCourses()
    {
        var courses = await _courseService.GetAllCourses();
        return Ok(courses);
    }

    // 2. GET COURSE BY ID
    [HttpGet("{courseId}")]
    public async Task<ActionResult<Course>> GetCourseById(int courseId)
    {
        var course = await _courseService.GetCourseById(courseId);

        if (course == null)
            return NotFound("Cannot find any course");

        return Ok(course);
    }

    // 3. ADD COURSE
    [HttpPost]
    public async Task<ActionResult> AddCourse([FromBody] Course course)
    {
        try
        {
            bool added = await _courseService.AddCourse(course);

            if (added)
                return Ok("Course added successfully");

            return StatusCode(500, "Failed to add course");
        }
        catch (Exception ex)
        {
            return StatusCode(500, ex.Message);
        }
    }

    // 4. UPDATE COURSE
    [HttpPut("{courseId}")]
    public async Task<ActionResult> UpdateCourse(int courseId, [FromBody] Course course)
    {
        try
        {
            bool updated = await _courseService.UpdateCourse(courseId, course);

            if (updated)
                return Ok("Course updated successfully");

            return NotFound("Cannot find any course");
        }
        catch (Exception ex)
        {
            return StatusCode(500, ex.Message);
        }
    }

    // 5. DELETE COURSE
    [HttpDelete("{courseId}")]
    public async Task<ActionResult> DeleteCourse(int courseId)
    {
        try
        {
            bool deleted = await _courseService.DeleteCourse(courseId);

            if (deleted)
                return Ok("Course deleted successfully");

            return NotFound("Cannot find any course");
        }
        catch (Exception ex)
        {
            return StatusCode(500, ex.Message);
        }
    }
    }
}


