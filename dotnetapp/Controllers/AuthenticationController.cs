    using Microsoft.AspNetCore.Mvc;
    using dotnetapp.Models;
    using dotnetapp.Services;
    using System;
    using System.Threading.Tasks;

    namespace dotnetapp.Controllers
    {
        [ApiController]
        [Route("api")]
        public class AuthenticationController : ControllerBase
        {
            private readonly IAuthService _authService;

            public AuthenticationController(IAuthService authService)
            {
                _authService = authService;
            }

            [HttpPost("register")]
            public async Task<IActionResult> Register([FromBody] User model)
            {
                try
                {
                    if (model == null)
                        return BadRequest("Invalid data");

                    var result = await _authService.Registration(model, model.UserRole);

                    ///new code added 

                     if (result.Item1 == 0)
                    return Conflict(new { message = result.Item2 });
                    //============================
                    return Ok(new { message = result.Item2 });
                }
                catch (Exception ex)
                {
                    return StatusCode(500, ex.Message);
                }
            }

            [HttpPost("login")]
            public async Task<IActionResult> Login([FromBody] LoginModel model)
            {
                try
                {
                    if (model == null)
                        return BadRequest("Invalid data");

                    var result = await _authService.Login(model);
                    return Ok(new { token = result.Item2 });
                }
                catch (Exception ex)
                {
                    return StatusCode(500, ex.Message);
                }
            }
        }

        [HttpGet("profile/{userId}")]
        public async Task<IActionResult> GetUserProfile(int userId)
        {
            var user = await _authService.GetUserById(userId);

            if (user == null)
                return NotFound("User not found");

            return Ok(new
            {
                user.UserId,
                user.Username,
                user.Email,
                user.MobileNumber,
                user.UserRole
            });
        }

    }
    
