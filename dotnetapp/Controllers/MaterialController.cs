// using Microsoft.AspNetCore.Mvc;
// using dotnetapp.Models;
// using dotnetapp.Services;

// namespace dotnetapp.Controllers
// {
//     [ApiController]
//     [Route("api/material")]
//     public class MaterialController : ControllerBase
//     {
//         private readonly MaterialService _service;

//         public MaterialController(MaterialService service)
//         {
//             _service = service;
//         }

//         [HttpGet]
//         public async Task<ActionResult<IEnumerable<Material>>> GetAll()
//         {
//             return Ok(await _service.GetAllMaterials());
//         }

//         [HttpGet("{id}")]
//         public async Task<ActionResult<Material>> GetById(int id)
//         {
//             var mat = await _service.GetMaterialById(id);
//             if (mat == null) return NotFound("Cannot find any material");
//             return Ok(mat);
//         }

//         [HttpPost]
//         public async Task<ActionResult> Add([FromBody] Material material)
//         {
//             await _service.AddMaterial(material);
//             return Ok("Material added successfully");
//         }

//         [HttpPut("{id}")]
//         public async Task<ActionResult> Update(int id, [FromBody] Material material)
//         {
//             var ok = await _service.UpdateMaterial(id, material);
//             if (!ok) return NotFound("Cannot find any material");
//             return Ok("Material updated successfully");
//         }

//         [HttpDelete("{id}")]
//         public async Task<ActionResult> Delete(int id)
//         {
//             var ok = await _service.DeleteMaterial(id);
//             if (!ok) return NotFound("Cannot find any material");
//             return Ok("Material deleted successfully");
//         }

//         [HttpGet("course/{courseId}")]
//         public async Task<ActionResult<IEnumerable<Material>>> ByCourse(int courseId)
//         {
//             return Ok(await _service.GetMaterialByCourseId(courseId));
//         }
//     }
// }

using Microsoft.AspNetCore.Mvc;
using dotnetapp.Services;
using dotnetapp.Models;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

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
