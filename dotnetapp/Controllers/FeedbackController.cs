using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using dotnetapp.Models;
using dotnetapp.Services;
namespace dotnetapp.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class FeedbackController : ControllerBase
    {
   
    private readonly FeedbackService _feedbackService;
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Feedback>>> GetAllFeedbacks()
    {
        try
        {
            var feedbacks = await _feedbackService.GetAllFeedbacks();
            return Ok(feedbacks);
        }
        catch(Exception ex)
        {
            return StatusCode(500,ex.Message);
        }
    }
    [HttpGet("{userId}")]
    public async Task<ActionResult<IEnumerable<Feedback>>> GetFeedbacksByUserId(int userId)
    {  
        try
        {
            var feedbacks = await _feedbackService.GetFeedbackByUserId(userId);
            return Ok(feedbacks);
        }
        catch(Exception ex)
        {
            return StatusCode(500,ex.Message);
        }
    }
    [HttpPost]
    public async Task<ActionResult> AddFeedback([FromBody] Feedback feedback)
    {
        try
        {
            await _feedbackService.AddFeedback(feedback);
            return Ok("Feedback added successfully.");
        }
        catch(Exception ex)
        {
            return StatusCode(500,ex.Message);
        }
    }
    [HttpDelete("{feedbackId}")]
    public async Task<ActionResult> DeleteFeedback(int feedbackId)
    {
        try
        {
            var result = await _feedbackService.DeleteFeedback(feedbackId);
            if(!result)
            {
                return NotFound("Feedback not found");
            }
            return Ok("Feedback deleted successfully");
        }
        catch (Exception ex)
        {
            return StatusCode(500,ex.Message);
        }
    } 
    }
}