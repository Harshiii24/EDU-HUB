using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using dotnetapp.Data;
using dotnetapp.Models;
using Microsoft.EntityFrameworkCore;
namespace dotnetapp.Services
{
    public class MaterialService
    {
        private readonly ApplicationDbContext _context;
        public MaterialService(ApplicationDbContext context)
        { _context=context; }
        public async Task<IEnumerable<Material>> GetAllMaterials()
        {
            return await _context.Materials.ToListAsync();
        }
        public async Task<Material> GetMaterialById(int materialId)
        {
            return await _context.Materials.FindAsync(materialId);
        }
        public async Task<bool> AddMaterial(Material material)
        {
            _context.Materials.Add(material);
            await _context.SaveChangesAsync();
            return true;
        }
        public async Task<bool> UpdatedMaterial(int materialId,Material material)
        {
            var existinfMaterial=await _context.Materials.FindAsync(materialId);
            if(existinfMaterial==null)
                return false;
            existinfMaterial.Title=material.Title;
            existinfMaterial.Description=material.Description;
            existinfMaterial.URL=material.URL;
            existinfMaterial.ContentType=material.ContentType;
            existinfMaterial.UploadDate=material.UploadDate;
            await _context.SaveChangesAsync();
            return true;
        }
        public async Task<bool> DeleteMaterial(int materialId)
        {
            var material=await _context.Materials.FindAsync(materialId);
            if(material==null)
                return false;
            _context.Materials.Remove(material);
            await _context.SaveChangesAsync();
            return true;
        }
        public async Task<IEnumerable<Material>> GetMaterialByCourseId(int courseId)
        {
            return await _context.Materials.Where(m=>m.CourseId==courseId).ToListAsync();
        }
    }
}