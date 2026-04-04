import { Component, OnInit } from '@angular/core';
import { EnrollmentService } from 'src/app/services/enrollment.service';
import { Enrollment } from 'src/app/models/enrollment.model';
import { CourseService } from 'src/app/services/course.service';
import { Course } from 'src/app/models/course.model';
import { HttpClient, HttpHeaders } from '@angular/common/http';

type StatusFilter = 'All' | 'Pending' | 'Approved' | 'Rejected';

@Component({
  selector: 'app-enrollmentlist',
  templateUrl: './enrollmentlist.component.html',
  styleUrls: ['./enrollmentlist.component.css']
})
export class EnrollmentlistComponent implements OnInit {

  enrollments: Enrollment[] = [];

  searchText: string = '';
  selectedStatus: StatusFilter = 'All';

  successMessage: string = '';
  errorMessage: string = '';
  loading: boolean = false;

  role: string = (localStorage.getItem('role') || '').toLowerCase();
  userId: number = Number(localStorage.getItem('userId') || 0);

  // ✅ Maps
  private courseTitleMap = new Map<number, string>();
  private usernameMap = new Map<number, string>();

  // ✅ same base url as your services
  private apiUrl = 'https://8080-baacdafcbceeafbfabbfffdeacfefabfc.premiumproject.examly.io';

  constructor(
    private enrollmentService: EnrollmentService,
    private courseService: CourseService,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    // ✅ Load mapping first (async), then load enrollments
    this.loadCourseMap();
    this.loadUserMap();       // if endpoint exists
    this.loadAllEnrollments();
  }

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('authToken');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  private loadCourseMap(): void {
    this.courseService.getAllCourses().subscribe({
      next: (courses: Course[]) => {
        this.courseTitleMap.clear();
        (courses || []).forEach((c: any) => {
          const id = c?.CourseId ?? c?.courseId ?? c?.Id ?? c?.id;
          const title = c?.Title ?? c?.title ?? c?.CourseName ?? c?.courseName;
          if (id) this.courseTitleMap.set(Number(id), (title ?? 'N/A').toString());
        });
      },
      error: () => {
        this.courseTitleMap.clear();
      }
    });
  }

  /**
   * ✅ IMPORTANT:
   * Username tabhi aa sakta hai jab backend me users fetch ka endpoint ho.
   * Aapka endpoint agar /api/user nahi hai, to yaha sirf URL change karo.
   */
  private loadUserMap(): void {
    this.http.get<any[]>(`${this.apiUrl}/api/user`, { headers: this.getAuthHeaders() }).subscribe({
      next: (users) => {
        this.usernameMap.clear();
        (users || []).forEach((u: any) => {
          const id = u?.UserId ?? u?.userId ?? u?.Id ?? u?.id;
          const name = u?.Username ?? u?.username ?? u?.Name ?? u?.name ?? u?.Email ?? u?.email;
          if (id) this.usernameMap.set(Number(id), (name ?? 'N/A').toString());
        });
      },
      error: () => {
        // endpoint missing/forbidden => username can't be shown
        this.usernameMap.clear();
      }
    });
  }

  loadAllEnrollments(): void {
    this.loading = true;
    this.errorMessage = '';

    this.enrollmentService.getAllEnrollments().subscribe({
      next: (data) => {
        const list = (data || []) as any[];
        this.enrollments = this.filterForEducator(list);
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'Failed to load enrollments.';
        setTimeout(() => (this.errorMessage = ''), 3000);
      }
    });
  }

  private filterForEducator(list: any[]): Enrollment[] {
    // Admin => show all
    if (this.role === 'admin') return list as Enrollment[];

    // Educator filter cannot work (because enrollment response doesn't include course educatorId)
    // So we return all for now.
    return list as Enrollment[];
  }

  // approve(enr: Enrollment): void {
  //   const updated: Enrollment = { ...enr, Status: 'Approved' };

  //   this.enrollmentService.updateEnrollmentStatus(String(enr.EnrollmentId), updated).subscribe({
  //     next: () => {
  //       enr.Status = 'Approved';
  //       this.showSuccess('Enrollment approved successfully.');
  //     },
  //     error: () => this.showError('Failed to approve enrollment.')
  //   });
  // }

  // reject(enr: Enrollment): void {
  //   const updated: Enrollment = { ...enr, Status: 'Rejected' };

  //   this.enrollmentService.updateEnrollmentStatus(String(enr.EnrollmentId), updated).subscribe({
  //     next: () => {
  //       enr.Status = 'Rejected';
  //       this.showSuccess('Enrollment rejected successfully.');
  //     },
  //     error: () => this.showError('Failed to reject enrollment.')
  //   });
  // }
  approve(enr: any): void {
    const payload = {
      EnrollmentId: enr?.EnrollmentId ?? enr?.enrollmentId,
      UserId: enr?.UserId ?? enr?.userId,
      CourseId: enr?.CourseId ?? enr?.courseId,
      EnrollmentDate: enr?.EnrollmentDate ?? enr?.enrollmentDate,
      Status: 'Approved'
    };
  
    this.enrollmentService.updateEnrollmentStatus(String(payload.EnrollmentId), payload as any).subscribe({
      next: () => {
        enr.Status = 'Approved';
        this.showSuccess('Enrollment approved successfully.');
      },
      error: (err) => {
        // ✅ Some environments return 200/204 in error callback
        const status = err?.status;
        if (status === 200 || status === 201 || status === 204) {
          enr.Status = 'Approved';
          this.showSuccess('Enrollment approved successfully.');
          return;
        }
        this.showError('Failed to approve enrollment.');
      }
    });
  }
  
  reject(enr: any): void {
    const payload = {
      EnrollmentId: enr?.EnrollmentId ?? enr?.enrollmentId,
      UserId: enr?.UserId ?? enr?.userId,
      CourseId: enr?.CourseId ?? enr?.courseId,
      EnrollmentDate: enr?.EnrollmentDate ?? enr?.enrollmentDate,
      Status: 'Rejected'
    };
  
    this.enrollmentService.updateEnrollmentStatus(String(payload.EnrollmentId), payload as any).subscribe({
      next: () => {
        enr.Status = 'Rejected';
        this.showSuccess('Enrollment rejected successfully.');
      },
      error: (err) => {
        const status = err?.status;
        if (status === 200 || status === 201 || status === 204) {
          enr.Status = 'Rejected';
          this.showSuccess('Enrollment rejected successfully.');
          return;
        }
        this.showError('Failed to reject enrollment.');
      }
    });
  }

  // ✅ Username from map (UserId -> Name)
  getUsername(e: any): string {
    const uid = Number(e?.UserId ?? e?.userId ?? 0);
    return this.usernameMap.get(uid) ?? `User-${uid || 'N/A'}`;
  }

  // ✅ Course title from map (CourseId -> Title)
  getCourseTitle(e: any): string {
    const cid = Number(e?.CourseId ?? e?.courseId ?? 0);
    return this.courseTitleMap.get(cid) ?? `Course-${cid || 'N/A'}`;
  }

  // ✅ date casing safe
  getEnrollmentDate(e: any): any {
    return e?.EnrollmentDate ?? e?.enrollmentDate ?? null;
  }

  // ✅ status casing safe
  getStatus(e: any): string {
    return (e?.Status ?? e?.status ?? 'Pending').toString();
  }

  filteredEnrollments(): Enrollment[] {
    const txt = this.searchText.trim().toLowerCase();

    return this.enrollments.filter((e: any) => {
      const username = this.getUsername(e).toLowerCase();
      const courseTitle = this.getCourseTitle(e).toLowerCase();
      const status = this.getStatus(e).toLowerCase();

      const matchesSearch = !txt || username.includes(txt) || courseTitle.includes(txt);
      const matchesStatus = this.selectedStatus === 'All' || status === this.selectedStatus.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }

  getStatusClass(status: any): string {
    const s = (status || '').toLowerCase();
    if (s === 'approved') return 'status approved';
    if (s === 'rejected') return 'status rejected';
    return 'status pending';
  }

  private showSuccess(msg: string) {
    this.successMessage = msg;
    this.errorMessage = '';
    setTimeout(() => (this.successMessage = ''), 2500);
  }

  private showError(msg: string) {
    this.errorMessage = msg;
    this.successMessage = '';
    setTimeout(() => (this.errorMessage = ''), 3000);
  }
}