using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using dotnetapp.Data;
using dotnetapp.Exceptions;
using dotnetapp.Models;

namespace dotnetapp.Services
{
    public class CourseService
    {
        private readonly ApplicationDbContext _context;

        public CourseService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Course>> GetAllCourses()
        {
            return await _context.Courses.ToListAsync();
        }

        public async Task<Course?> GetCourseById(int courseId)
        {
            return await _context.Courses
                .FirstOrDefaultAsync(c => c.CourseId == courseId);
        }

        public async Task<bool> AddCourse(Course course)
        {
            bool exists = await _context.Courses
                .AnyAsync(c => c.Title.ToLower() == course.Title.ToLower());

            if (exists)
                throw new CourseException("A course with the same name already exists");

            await _context.Courses.AddAsync(course);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> UpdateCourse(int courseId, Course course)
        {
            var existing = await _context.Courses.FirstOrDefaultAsync(c => c.CourseId == courseId);
            if (existing == null)
                return false;

            existing.Title = course.Title;
            existing.Description = course.Description;
            existing.CourseStartDate = course.CourseStartDate;
            existing.CourseEndDate = course.CourseEndDate;
            existing.Category = course.Category;
            existing.Level = course.Level;

            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> DeleteCourse(int courseId)
        {
            var course = await _context.Courses.FirstOrDefaultAsync(c => c.CourseId == courseId);
            if (course == null)
                return false;

            _context.Courses.Remove(course);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}