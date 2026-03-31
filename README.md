# 822b0576-45e8-407a-9fd1-e957e2beb6f4-9e2a323c-73fe-44f8-a060-96151b913f0c

https://sonar.server.examly.io/dashboard?id=iamneo-production-2_822b0576-45e8-407a-9fd1-e957e2beb6f4-9e2a323c-73fe-44f8-a060-96151b913f0c&amp;codeScope=overall



using dotnetapp.Models;
using dotnetapp.Services.Interfaces;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace dotnetapp.Services.Implementations
{
    public class AuthService : IAuthService
    {
        private readonly UserManager`<ApplicationUser>` _userManager;
        private readonly IConfiguration _configuration;

    public AuthService(UserManager`<ApplicationUser>` userManager, IConfiguration configuration)
        {
            _userManager = userManager;
            _configuration = configuration;
        }

    public async Task`<string>` Register(RegisterModel model)
        {
            var user = new ApplicationUser
            {
                UserName = model.Email,
                Email = model.Email,
                Role = model.Role
            };

    var result = await _userManager.CreateAsync(user, model.Password);

    if (!result.Succeeded)
                return null;

    await _userManager.AddToRoleAsync(user, model.Role);

    return "User Registered Successfully";
        }

    public async Task`<string>` Login(LoginModel model)
        {
            var user = await _userManager.FindByEmailAsync(model.Email);

    if (user == null || !await _userManager.CheckPasswordAsync(user, model.Password))
                return null;

    return GenerateJwtToken(user);
        }

    private string GenerateJwtToken(ApplicationUser user)
        {
            var claims = new[]
            {
                new Claim(ClaimTypes.Name, user.Email),
                new Claim(ClaimTypes.Role, user.Role)
            };

    var key = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(_configuration["Jwt:Key"])
            );

    var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

    var token = new JwtSecurityToken(
                issuer: _configuration["Jwt:Issuer"],
                audience: _configuration["Jwt:Audience"],
                claims: claims,
                expires: DateTime.Now.AddHours(3),
                signingCredentials: creds
            );

    return new JwtSecurityTokenHandler().WriteToken(token);
        }
    }
}
