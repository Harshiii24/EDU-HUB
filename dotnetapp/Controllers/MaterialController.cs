using Microsoft.AspNetCore.Mvc;
using dotnetapp.Models;
using dotnetapp.Services;

namespace dotnetapp.Controllers
{
    [ApiController]
    [Route("api/material")]
    public class MaterialController : ControllerBase
    {
        private readonly MaterialService _service;

        public MaterialController(MaterialService service)
        {
            _service = service;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Material>>> GetAll()
        {
            return Ok(await _service.GetAllMaterials());
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Material>> GetById(int id)
        {
            var mat = await _service.GetMaterialById(id);
            if (mat == null) return NotFound("Cannot find any material");
            return Ok(mat);
        }

        [HttpPost]
        public async Task<ActionResult> Add([FromBody] Material material)
        {
            await _service.AddMaterial(material);
            return Ok("Material added successfully");
        }

        [HttpPut("{id}")]
        public async Task<ActionResult> Update(int id, [FromBody] Material material)
        {
            var ok = await _service.UpdateMaterial(id, material);
            if (!ok) return NotFound("Cannot find any material");
            return Ok("Material updated successfully");
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            var ok = await _service.DeleteMaterial(id);
            if (!ok) return NotFound("Cannot find any material");
            return Ok("Material deleted successfully");
        }

        [HttpGet("course/{courseId}")]
        public async Task<ActionResult<IEnumerable<Material>>> ByCourse(int courseId)
        {
            return Ok(await _service.GetMaterialByCourseId(courseId));
        }
    }
}