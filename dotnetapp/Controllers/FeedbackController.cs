using Microsoft.AspNetCore.Mvc;
using dotnetapp.Models;
using dotnetapp.Services;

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
        public async Task<ActionResult<IEnumerable<Feedback>>> GetAll()
        {
            return Ok(await _service.GetAllFeedbacks());
        }

        [HttpGet("{userId}")]
        public async Task<ActionResult<IEnumerable<Feedback>>> ByUser(int userId)
        {
            return Ok(await _service.GetFeedbacksByUserId(userId));
        }

        [HttpPost]
        public async Task<ActionResult> Add([FromBody] Feedback feedback)
        {
            await _service.AddFeedback(feedback);
            return Ok("Feedback added successfully");
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            var ok = await _service.DeleteFeedback(id);
            if (!ok) return NotFound("Cannot find any feedback");
            return Ok("Feedback deleted successfully");
        }
    }
}