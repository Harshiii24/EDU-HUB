using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using dotnetapp.Data;
using dotnetapp.Models;
using Microsoft.EntityFrameworkCore;

namespace dotnetapp.Services
{
    public class EnrollmentService
    {
        private readonly ApplicationDbContext _context;

        public EnrollmentService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Enrollment>> GetAllEnrollments()
        {
            return await _context.Enrollments
                .Include(e => e.User)
                .Include(e => e.Course)
                .ToListAsync();
        }

        public async Task<Enrollment?> GetEnrollmentById(int enrollmentId)
        {
            return await _context.Enrollments
                .Include(e => e.User)
                .Include(e => e.Course)
                .FirstOrDefaultAsync(e => e.EnrollmentId == enrollmentId);
        }

        public async Task<Enrollment?> GetEnrollmentByUserAndCourse(int userId, int courseId)
        {
            return await _context.Enrollments
                .FirstOrDefaultAsync(e => e.UserId == userId && e.CourseId == courseId);
        }

        public async Task<bool> IsActiveEnrollmentExists(int userId, int courseId)
        {
            return await _context.Enrollments.AnyAsync(e =>
                e.UserId == userId &&
                e.CourseId == courseId &&
                (e.Status == "Pending" || e.Status == "Approved")
            );
        }

        public async Task<bool> EnrollmentExists(int userId, int courseId)
        {
            return await IsActiveEnrollmentExists(userId, courseId);
        }

        public async Task<bool> AddEnrollment(Enrollment enrollment)
        {
            await _context.Enrollments.AddAsync(enrollment);
            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<bool> UpdateEnrollment(int enrollmentId, Enrollment enrollment)
        {
            var existing = await _context.Enrollments.FindAsync(enrollmentId);
            if (existing == null)
                return false;

            existing.UserId = enrollment.UserId;
            existing.CourseId = enrollment.CourseId;
            existing.EnrollmentDate = enrollment.EnrollmentDate;
            existing.Status = enrollment.Status;

            _context.Enrollments.Update(existing);
            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<bool> DeleteEnrollment(int enrollmentId)
        {
            var enrollment = await _context.Enrollments.FindAsync(enrollmentId);
            if (enrollment == null)
                return false;

            _context.Enrollments.Remove(enrollment);
            return await _context.SaveChangesAsync() > 0;
        }

        public async Task<IEnumerable<Enrollment>> GetEnrollmentsByUserId(int userId)
        {
            return await _context.Enrollments
                .Where(e => e.UserId == userId)
                .Include(e => e.User)
                .Include(e => e.Course)
                .ToListAsync();
        }

        public async Task<IEnumerable<Enrollment>> GetEnrollmentsByCourseId(int courseId)
        {
            return await _context.Enrollments
                .Where(e => e.CourseId == courseId)
                .Include(e => e.User)
                .Include(e => e.Course)
                .ToListAsync();
        }
    }
}
