using Microsoft.AspNetCore.Mvc;
using dotnetapp.Services;
using dotnetapp.Models;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization;

namespace dotnetapp.Controllers
{
    [ApiController]
    [Route("api/material")]
    public class MaterialController : ControllerBase
    {
        private readonly MaterialService _materialService;

        public MaterialController(MaterialService materialService)
        {
            _materialService = materialService;
        }

        [HttpGet]
        [Authorize(Roles="Student")]
        public async Task<ActionResult<IEnumerable<Material>>> GetAllMaterials()
        {
            try
            {
                return Ok(await _materialService.GetAllMaterials());
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpGet("{materialId}")]
        public async Task<ActionResult<Material>> GetMaterialById(int materialId)
        {
            try
            {
                var material = await _materialService.GetMaterialById(materialId);
                if (material == null)
                    return NotFound("Cannot find any material");

                return Ok(material);
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpPost]
        //[Authorize(Roles="Educator")]
        public async Task<ActionResult> AddMaterial([FromBody] Material material)
        {
            try
            {
                var result = await _materialService.AddMaterial(material);
                if (result)
                    return Ok("Material added successfully");

                return StatusCode(500, "Failed to add material");
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpPut("{materialId}")]
        [Authorize(Roles="Educator")]
        public async Task<ActionResult> UpdateMaterial(int materialId, [FromBody] Material material)
        {
            try
            {
                var result = await _materialService.UpdateMaterial(materialId, material);
                if (!result)
                    return NotFound("Cannot find any material");

                return Ok("Material updated successfully");
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpDelete("{materialId}")]
        [Authorize(Roles="Educator")]
        public async Task<ActionResult> DeleteMaterial(int materialId)
        {
            try
            {
                var result = await _materialService.DeleteMaterial(materialId);
                if (!result)
                    return NotFound("Cannot find any material");

                return Ok("Material deleted successfully");
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }

        [HttpGet("course/{courseId}")]
        public async Task<ActionResult<IEnumerable<Material>>> GetMaterialByCourseId(int courseId)
        {
            try
            {
                return Ok(await _materialService.GetMaterialByCourseId(courseId));
            }
            catch (Exception ex)
            {
                return StatusCode(500, ex.Message);
            }
        }
    }
}
