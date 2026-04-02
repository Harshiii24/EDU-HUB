// using Microsoft.EntityFrameworkCore;
// using dotnetapp.Models;

// namespace dotnetapp.Data
// {
//     public class ApplicationDbContext : DbContext
//     {
//         public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
//             : base(options)
//         {
//         }

//         // ✅ Your custom tables
//         public DbSet<Course> Courses { get; set; }
//         public DbSet<Enrollment> Enrollments { get; set; }
//         public DbSet<Material> Materials { get; set; }
//         public DbSet<Feedback> Feedbacks { get; set; }

//         // ✅ IMPORTANT: ApplicationUser must be added as a normal entity
//         public DbSet<ApplicationUser> ApplicationUsers { get; set; }

//         // ✅ Your custom user table (separate from Identity)
//         public DbSet<User> Users { get; set; }

//         protected override void OnModelCreating(ModelBuilder modelBuilder)
//         {
//             base.OnModelCreating(modelBuilder);

//             modelBuilder.Entity<Enrollment>()
//                 .HasOne(e => e.User)
//                 .WithMany()
//                 .HasForeignKey(e => e.UserId)
//                 .OnDelete(DeleteBehavior.Cascade);

//             modelBuilder.Entity<Enrollment>()
//                 .HasOne(e => e.Course)
//                 .WithMany()
//                 .HasForeignKey(e => e.CourseId)
//                 .OnDelete(DeleteBehavior.Cascade);

//             modelBuilder.Entity<Material>()
//                 .HasOne(m => m.Course)
//                 .WithMany()
//                 .HasForeignKey(m => m.CourseId)
//                 .OnDelete(DeleteBehavior.Cascade);

//             modelBuilder.Entity<Feedback>()
//                 .HasOne(f => f.User)
//                 .WithMany()
//                 .HasForeignKey(f => f.UserId)
//                 .OnDelete(DeleteBehavior.Cascade);
//         }
//     }
// }

using Microsoft.EntityFrameworkCore;
using dotnetapp.Models;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
namespace dotnetapp.Data
{
    public class ApplicationDbContext : IdentityDbContext<ApplicationUser>
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        // ✅ Your custom tables
        public DbSet<Course> Courses { get; set; }
        public DbSet<Enrollment> Enrollments { get; set; }
        public DbSet<Material> Materials { get; set; }
        public DbSet<Feedback> Feedbacks { get; set; }

        // ✅ IMPORTANT: ApplicationUser must be added as a normal entity
        public DbSet<ApplicationUser> ApplicationUsers { get; set; }

        // ✅ Your custom user table (separate from Identity)
        public DbSet<User> Users { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<Enrollment>()
                .HasOne(e => e.User)
                .WithMany()
                .HasForeignKey(e => e.UserId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Enrollment>()
                .HasOne(e => e.Course)
                .WithMany()
                .HasForeignKey(e => e.CourseId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Material>()
                .HasOne(m => m.Course)
                .WithMany()
                .HasForeignKey(m => m.CourseId)
                .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<Feedback>()
                .HasOne(f => f.User)
                .WithMany()
                .HasForeignKey(f => f.UserId)
                .OnDelete(DeleteBehavior.Cascade);
        }
    }
}