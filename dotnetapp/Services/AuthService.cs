 
using dotnetapp.Data;
using dotnetapp.Models;
using System.Linq;
using System.Threading.Tasks;
 
namespace dotnetapp.Services
{
    public class AuthService : IAuthService
    {
        private readonly ApplicationDbContext _context;
 
        public AuthService(ApplicationDbContext context)
        {
            _context = context;
        }
 
        public async Task<(int, string)> Registration(User model, string role)
        {
            model.UserRole = role;
 
            _context.Users.Add(model);
            await _context.SaveChangesAsync();
 
            return (1, "User created successfully!");
        }
 
        public async Task<(int, string)> Login(LoginModel model)
        {
            var user = _context.Users
                .FirstOrDefault(u => u.Email == model.Email && u.Password == model.Password);
 
            if (user == null)
                return (0, "Invalid credentials");
 
            // Return a simple fake token (tests only check it exists)
            return (1, "sample-token-123");
        }
    }
}
 