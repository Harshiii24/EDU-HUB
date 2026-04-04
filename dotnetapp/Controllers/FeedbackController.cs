using Microsoft.AspNetCore.Mvc;
using dotnetapp.Models;
using dotnetapp.Services;
using Microsoft.AspNetCore.Authorization;

namespace dotnetapp.Controllers
{
    [ApiController]
    [Route("api/feedback")]
    public class FeedbackController : ControllerBase
    {
        private readonly FeedbackService _service;

        public FeedbackController(FeedbackService service)
        {
            _service = service;
        }

        [HttpGet]
        [Authorize(Roles="Educator")]
        public async Task<ActionResult<IEnumerable<Feedback>>> GetAll()
        {
            var res= await _service.GetAllFeedbacks();
            return Ok(res);
        }

        [HttpGet("{userId}")]
        [Authorize(Roles="Student")]
        public async Task<ActionResult<IEnumerable<Feedback>>> ByUser(int userId)
        {
            return Ok(await _service.GetFeedbacksByUserId(userId));
        }

        [HttpPost]
        [Authorize(Roles="Student")]
        public async Task<ActionResult> Add([FromBody] Feedback feedback)
        {
            await _service.AddFeedback(feedback);
            return Ok();
        }

        [HttpDelete("{id}")]
        [Authorize(Roles="Student")]
        public async Task<ActionResult> Delete(int id)
        {
            var ok = await _service.DeleteFeedback(id);
            if (!ok) return NotFound("Cannot find any feedback");
            return Ok(new {
                message = "deleted succesfully"
            });
        }
    }
}