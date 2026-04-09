using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using dotnetapp.Models;
using dotnetapp.Data;
using Microsoft.EntityFrameworkCore;

namespace dotnetapp.Services
{
    public class MaterialService
    {
        private readonly ApplicationDbContext _context;

        public MaterialService(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Material>> GetAllMaterials()
        {
            return await _context.Materials.ToListAsync();
        }

        public async Task<Material?> GetMaterialById(int materialId)
        {
            return await _context.Materials.FindAsync(materialId);
        }

        public async Task<bool> AddMaterial(Material material)
        {
            _context.Materials.Add(material);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> UpdateMaterial(int materialId, Material material)
        {
            var existing = await _context.Materials.FindAsync(materialId);
            if (existing == null)
                return false;

            existing.Title = material.Title;
            existing.Description = material.Description;
            existing.URL = material.URL;
            existing.ContentType = material.ContentType;
            existing.UploadDate = material.UploadDate;

            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<bool> DeleteMaterial(int materialId)
        {
            var existing = await _context.Materials.FindAsync(materialId);
            if (existing == null)
                return false;

            _context.Materials.Remove(existing);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<IEnumerable<Material>> GetMaterialByCourseId(int courseId)
        {
            return await _context.Materials.Where(m => m.CourseId == courseId).ToListAsync();
        }
    }
}