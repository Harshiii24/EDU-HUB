// using System;
// using System.Collections.Generic;
// using System.Linq;
// using System.Threading.Tasks;
// using Microsoft.AspNetCore.Mvc;
// using dotnetapp.Models;
// using dotnetapp.Services;
// namespace dotnetapp.Controllers
// {
//     [ApiController]
//     [Route("api")]
//     public class AuthenticationController : ControllerBase
//     {
//         private readonly IAuthService _authService;
 
//         public AuthenticationController(IAuthService authService)
//         {
//             _authService = authService;
//         }
 
//         [HttpPost("register")]
//         public async Task<IActionResult> Register([FromBody] User model)
//         {
//             try
//             {
//                 if (model == null)
//                     return BadRequest("Invalid data");
 
//                 var result = await _authService.Registration(model, model.UserRole);
//                 return Ok(new { message = result.Item2 });
//             }
//             catch (Exception ex)
//             {
//                 return StatusCode(500, ex.Message);
//             }
//         }
 
//         [HttpPost("login")]
//         public async Task<IActionResult> Login([FromBody] LoginModel model)
//         {
//             try
//             {
//                 if (model == null)
//                     return BadRequest("Invalid data");
 
//                 var result = await _authService.Login(model);
//                 return Ok(new { token = result.Item2 });
//             }
//             catch (Exception ex)
//             {
//                 return StatusCode(500, ex.Message);
//             }
//         }
//     }
// }
 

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
}
 
