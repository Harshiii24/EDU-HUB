// using System;
// using System.Collections.Generic;
// using System.Linq;
// using System.Threading.Tasks;

// namespace dotnetapp.Models
// {
//     public class UserRoles
//     {
//         public string Educator { get; set; }
//         public string Student { get; set; }
//     }
// }


using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace dotnetapp.Models
{
    
public interface UserRoles
{
    public const string Educator = "Educator";
    public const string Student = "Student";
}

}