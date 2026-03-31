using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using dotnetapp.Data;
using dotnetapp.Exceptions;
using dotnetapp.Models;
using System.Threading.Tasks;

public class CourseService
{
    private readonly ApplicationDbContext _context;

    public CourseService(ApplicationDbContext context)
    {
        _context = context;
    }

    // 1. Get all courses
    public async Task<IEnumerable<Course>> GetAllCourses()
    {
        return await _context.Courses.ToListAsync();
    }

    // 2. Get course by ID
    public async Task<Course?> GetCourseById(int courseId)
    {
        return await _context.Courses
            .FirstOrDefaultAsync(c => c.CourseId == courseId);
    }

    // 3. Add new course
    public async Task<bool> AddCourse(Course course)
    {
        // Check duplicate name
        bool exists = await _context.Courses
            .AnyAsync(c => c.Title.ToLower() == course.Title.ToLower());

        if (exists)
        {
            throw new CourseException("A course with the same name already exists");
        }

        await _context.Courses.AddAsync(course);
        await _context.SaveChangesAsync();
        return true;
    }

    // 4. Update existing course
    public async Task<bool> UpdateCourse(int courseId, Course course)
    {
        var existingCourse = await _context.Courses
            .FirstOrDefaultAsync(c => c.CourseId == courseId);

        if (existingCourse == null)
            return false;

       
        existingCourse.Title = course.Title;
        existingCourse.Description = course.Description;
        existingCourse.CourseStartDate = course.CourseStartDate;
        existingCourse.CourseEndDate = course.CourseEndDate;
        existingCourse.Category = course.Category;
        existingCourse.Level = course.Level;


        await _context.SaveChangesAsync();
        return true;
    }

    // 5. Delete a course
    public async Task<bool> DeleteCourse(int courseId)
    {
        var course = await _context.Courses
            .FirstOrDefaultAsync(c => c.CourseId == courseId);

        if (course == null)
            return false;

        _context.Courses.Remove(course);
        await _context.SaveChangesAsync();
        return true;
    }
}