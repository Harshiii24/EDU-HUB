// using System;
// using System.Collections.Generic;
// using System.Linq;
// using System.Threading.Tasks;

// namespace dotnetapp.Models
// {
//     public class Material
//     {
//         public int MaterialId { get; set; }
//         public int CourseId { get; set; }
//         public Course? Course { get; set; }
//         public string Title { get; set; }
//         public string Description { get; set; }
//         public string URL { get; set; }
//         public DateTime UploadDate { get; set; }
//         public string ContentType { get; set; }
//     }
// }


using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace dotnetapp.Models
{
    public class Material
    {
        public int MaterialId { get; set; }
        public int CourseId { get; set; }
        public Course? Course { get; set; }
        public string Title { get; set; }
        public string Description { get; set; }
        public string URL { get; set; }
        public DateTime UploadDate { get; set; }
        public string ContentType { get; set; }
    }
}
