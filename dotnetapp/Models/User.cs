// using System.ComponentModel.DataAnnotations;
// using System.ComponentModel.DataAnnotations.Schema;

// namespace dotnetapp.Models
// {
//     public class User
//     {
//         [Key]   // ✅ REQUIRED: Primary Key
//         [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
//         public int UserId { get; set; }

//         [Required]
//         public string Email { get; set; }

//         [Required]
//         public string Password { get; set; }

//         [Required]
//         public string Username { get; set; }

//         [Required]
//         public string MobileNumber { get; set; }

//         [Required]
//         public string UserRole { get; set; }   // Educator / Student
//     }
// }

using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace dotnetapp.Models
{
    public class User
    {
          // ✅ REQUIRED: Primary Key
       
        public int UserId { get; set; }
        public string? AspNetUserId { get; set; }

     
        public string Email { get; set; }

       
        public string Password { get; set; }

       
        public string Username { get; set; }

       
        public string MobileNumber { get; set; }

      
        public string UserRole { get; set; } 
    }
}