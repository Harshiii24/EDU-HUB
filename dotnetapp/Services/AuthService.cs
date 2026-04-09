using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using dotnetapp.Data;
using dotnetapp.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;

namespace dotnetapp.Services
{
    public class AuthService : IAuthService
    {
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly RoleManager<IdentityRole> _roleManager;
        private readonly IConfiguration _configuration;
        private readonly ApplicationDbContext _context;

        public AuthService(
            UserManager<ApplicationUser> userManager,
            RoleManager<IdentityRole> roleManager,
            IConfiguration configuration,
            ApplicationDbContext context)
        {
            _userManager = userManager;
            _roleManager = roleManager;
            _configuration = configuration;
            _context = context;
        }

    
        public async Task<(int, string)> Registration(User model, string role)
        {
          
            var identityUser = await _userManager.FindByEmailAsync(model.Email);
            if (identityUser != null)
            {
                return (0, "User already exists");
            }

       
            var applicationUser = new ApplicationUser
            {
                Email = model.Email,
                UserName = model.Email,
                Name = model.Username.Substring(0, Math.Min(30, model.Username.Length)),
                MobileNumber = model.MobileNumber
            };

            var result = await _userManager.CreateAsync(applicationUser, model.Password);
            model.AspNetUserId = applicationUser.Id;
            if (!result.Succeeded)
            {
                return (0, "User creation failed");
            }

           
            if (!await _roleManager.RoleExistsAsync(role))
            {
                await _roleManager.CreateAsync(new IdentityRole(role));
            }

            await _userManager.AddToRoleAsync(applicationUser, role);

            model.UserRole = role;

             model.Password = BCrypt.Net.BCrypt.HashPassword(model. Password);
 
            _context.Users.Add(model);
            await _context.SaveChangesAsync();

            return (1, "User created successfully!");
        }


        public async Task<(int, string)> Login(LoginModel model)
        {
            var user = await _userManager.FindByEmailAsync(model.Email);
            if (user == null)
            {
                return (0, "Invalid email");
            }

            if (!await _userManager.CheckPasswordAsync(user, model.Password))
            {
                return (0, "Invalid password");
            }

            var roles = await _userManager.GetRolesAsync(user);
            var users = await _context.Users.FirstOrDefaultAsync(e => e.AspNetUserId == user.Id);

            var claims = new List<Claim>
            {
                new Claim(ClaimTypes.Name, user.UserName),
                new Claim(ClaimTypes.Email, user.Email),
                new Claim("role", users.UserRole),
                new Claim("userId",users.UserId.ToString())
                
            };

            foreach (var role in roles)
            {
                claims.Add(new Claim(ClaimTypes.Role, role));
            }

            var token = GenerateToken(claims);
            return (1, token);
        }


        private string GenerateToken(IEnumerable<Claim> claims)
        {
            var secret = _configuration["JWT:Secret"];
            var issuer = _configuration["JWT:ValidIssuer"];
            var audience = _configuration["JWT:ValidAudience"];

            var signingKey = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(secret)
            );

            var token = new JwtSecurityToken(
                issuer: issuer,
                audience: audience,
                expires: DateTime.UtcNow.AddHours(1),
                claims: claims,
                signingCredentials: new SigningCredentials(
                    signingKey,
                    SecurityAlgorithms.HmacSha256
                )
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }

    
        public async Task<User?> GetUserById(int id)
        {
            return await _context.Users
                .FirstOrDefaultAsync(u => u.UserId == id);
        }
    }
}
