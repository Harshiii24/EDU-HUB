using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using dotnetapp.Services;
using dotnetapp.Models;
using dotnetapp.Exceptions;
namespace dotnetapp.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class MaterialController : ControllerBase
    {
        private readonly MaterialService _materialService;
        public MaterialController(MaterialService materialService)
        {
            _materialService=materialService;
        }
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Material>>> GetAllMaterials()
        {
            try
            {
              return Ok(await _materialService.GetAllMaterials());
            }
            catch (CourseException ex )
            {
                return StatusCode(500,"Internal Server Error response");
            }
        }
        [HttpGet("{materialId}")]
        public async Task<ActionResult<Material>> GetMaterialById(int materialId)
        {
            try
            {
                var material= await _materialService.GetMaterialById(materialId);
                if(material==null)
                    return NotFound("Cannot find any material");
                return Ok(material);
            }
            catch(CourseException ex)
            {
                return StatusCode(500,"Internal Server Error response");
            }
        }
        [HttpPost]
        public async Task<ActionResult> AddMaterial([FromBody] Material material)
        {
            try
            {
                var result=await _materialService.AddMaterial(material);
                if(!result) return Ok("Material added successfully");
                return StatusCode(500,"Falied to add material");
            }
            catch (CourseException ex)
            {
                
                 return StatusCode(500,"Internal Server Error response");
            }
        }
        [HttpPut("{materialId}")]
        public async Task<ActionResult> UpdateMaterial(int materialId,[FromBody] Material material)
        {
            try
            {
                var result=await _materialService.UpdatedMaterial(materialId,material);
                if(!result) return Ok("Material updated successfully");
                return NotFound("Cannot find any material");
            }
            catch (CourseException ex)
            {
                
                 return StatusCode(500,"Internal Server Error response");
            }
        }
        [HttpDelete("{materialId}")]
        public async Task<ActionResult> DeleteMaterial(int materialId)
        {
            try
            {
                var result=await _materialService.DeleteMaterial(materialId);
                if(!result) return NotFound("Cannot find any material");
                return  Ok("Material deleted successfully");
            }
            catch (CourseException ex)
            {
                
                 return StatusCode(500,"Internal Server Error response");
            }
        }
        [HttpGet("course/{courseId}")]
        public async Task<ActionResult<IEnumerable<Material>>> GetMaterialsByCourseId(int courseId)
        {
            try
            {
                var result=await _materialService.GetMaterialByCourseId(courseId);
                return Ok(result);
            }
            catch (CourseException ex)
            {
                
                 return StatusCode(500,"Internal Server Error response");
            }
        }

    }
}