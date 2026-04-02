
// using dotnetapp.Data;
// using dotnetapp.Models;
// using System.Linq;
// using System.Threading.Tasks;

// namespace dotnetapp.Services
// {
//     public class AuthService : IAuthService
//     {
//         private readonly ApplicationDbContext _context;

//         public AuthService(ApplicationDbContext context)
//         {
//             _context = context;
//         }

//         public async Task<(int, string)> Registration(User model, string role)
//         {
//             model.UserRole = role;

//             _context.Users.Add(model);
//             await _context.SaveChangesAsync();

//             return (1, "User created successfully!");
//         }

//         public async Task<(int, string)> Login(LoginModel model)
//         {
//             var user = _context.Users
//                 .FirstOrDefault(u => u.Email == model.Email && u.Password == model.Password);

//             if (user == null)
//                 return (0, "Invalid credentials");

//             // Return a simple fake token (tests only check it exists)
//             return (1, "sample-token-123");
//         }
//     }
// }


using dotnetapp.Models;
using dotnetapp.Data;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.Configuration;
using System.Threading.Tasks;
using System.Linq;
using System;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using Microsoft.IdentityModel.Tokens;
using System.Text;

namespace dotnetapp.Services
{
    public class AuthService : IAuthService
    {
        private readonly UserManager<ApplicationUser> userManager;
        private readonly RoleManager<IdentityRole> roleManager;
        private readonly IConfiguration configuration;
        private readonly ApplicationDbContext context;

        public AuthService(
            UserManager<ApplicationUser> userManager,
            RoleManager<IdentityRole> roleManager,
            IConfiguration configuration,
            ApplicationDbContext context)
        {
            this.userManager = userManager;
            this.roleManager = roleManager;
            this.configuration = configuration;
            this.context = context;
        }

        //register second

        public async Task<(int, string)> Registration(User model, string role)
        {
            // Check if user already exists
            var existingUser = context.Users
                .FirstOrDefault(u => u.Email == model.Email);

            if (existingUser != null)
            {
                return (0, "User already exists");
            }

            // Assign role and save user
            model.UserRole = role;
            context.Users.Add(model);
            await context.SaveChangesAsync();

            return (1, "User created successfully!");
        }

        // ✅ REGISTER
        // public async Task<(int, string)> Registration(User model, string role)
        // {
        //     // Check if user already exists
        //     var existingUser = await userManager.FindByEmailAsync(model.Email);
        //     if (existingUser != null)
        //     {
        //         return (0, "User already exists");
        //     }

        //     // Create Identity user
        //     var user = new ApplicationUser
        //     {
        //         Email = model.Email,
        //         UserName = model.Username,
        //         Name = model.Username
        //     };


        //     // var result = await userManager.CreateAsync(user, model.Password);
        //     // if (!result.Succeeded)
        //     // {
        //     //     return (0, "User creation failed! Please check user details and try again");
        //     // }

        //     var result = await userManager.CreateAsync(user, model.Password);

        //     if (!result.Succeeded)
        //     {
        //         var errors = string.Join(", ", result.Errors.Select(e => e.Description));
        //         return (0, errors);
        //     }


        //     // Create role if not exists
        //     if (!await roleManager.RoleExistsAsync(role))
        //     {
        //         await roleManager.CreateAsync(new IdentityRole(role));
        //     }

        //     // Assign role to user
        //     await userManager.AddToRoleAsync(user, role);

        //     // Save user info into Users table
        //     context.Users.Add(model);
        //     await context.SaveChangesAsync();

        //     return (1, "User created successfully!");
        // }

        // ✅ LOGIN
        // public async Task<(int, string)> Login(LoginModel model)
        // {
        //     // Find user by email
        //     var user = await userManager.FindByEmailAsync(model.Email);
        //     if (user == null)
        //     {
        //         return (0, "Invalid email");
        //     }

        //     // Validate password
        //     if (!await userManager.CheckPasswordAsync(user, model.Password))
        //     {
        //         return (0, "Invalid password");
        //     }

        //     // Get user roles
        //     var userRoles = await userManager.GetRolesAsync(user);

        //     // Create claims
        //     var claims = new[]
        //     {
        //         new Claim(ClaimTypes.Email, user.Email),
        //         new Claim(ClaimTypes.NameIdentifier, user.Id),
        //         new Claim(ClaimTypes.Role, userRoles.First())
        //     };

        //     // Generate JWT token
        //     var token = GenerateToken(claims);
        //     return (1, token);
        // }


        //login second
        public async Task<(int, string)> Login(LoginModel model)
        {
            var user = context.Users.FirstOrDefault(
                u => u.Email == model.Email && u.Password == model.Password);

            if (user == null)
            {
                return (0, "Invalid credentials");
            }

            var claims = new[]
            {
        new Claim(ClaimTypes.Email, user.Email),
        new Claim(ClaimTypes.Name, user.Username),
        new Claim(ClaimTypes.Role, user.UserRole)
    };

            var token = GenerateToken(claims);
            return (1, token);
        }


        // ✅ JWT TOKEN CREATION
        private string GenerateToken(IEnumerable<Claim> claims)
        {
            var key = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(configuration["JWT:Secret"])
            );

            var token = new JwtSecurityToken(
                issuer: configuration["JWT:ValidIssuer"],
                audience: configuration["JWT:ValidAudience"],
                expires: DateTime.Now.AddHours(2),
                claims: claims,
                signingCredentials: new SigningCredentials(key, SecurityAlgorithms.HmacSha256)
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }
    }
}
