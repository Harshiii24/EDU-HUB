using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using dotnetapp.Models;


namespace dotnetapp.Services
{
    public class AuthService : IAuthService
    {
        private readonly UserManager<ApplicationUser> _userManager;
        private readonly IConfiguration _configuration;
        public AuthService(UserManager<ApplicationUser> userManager,Iconfiguration configuration)
        {
            _userManager=userManager;
            _configuration=configuration;
        }
        public async Task<string> Register(RegisterModel model)
        {
            var user=new ApplicationUser
            {
                UserName=model.Email,
                Email=model.Email,
                Role=model.Role
            };
            var result=await _userManager.CreateAysnc(user,model.Password);
        }
        
    }
}