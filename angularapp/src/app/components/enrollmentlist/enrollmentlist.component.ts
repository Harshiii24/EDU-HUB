import { Component, OnInit } from '@angular/core';
import { EnrollmentService } from 'src/app/services/enrollment.service';
import { Enrollment } from 'src/app/models/enrollment.model';
import { CourseService } from 'src/app/services/course.service';
import { Course } from 'src/app/models/course.model';
import { HttpClient, HttpHeaders } from '@angular/common/http';
 
import { forkJoin, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
 
 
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
 
 
  private courseTitleMap = new Map<number, string>();
  private usernameMap = new Map<number, string>();
 
  private apiUrl = 'https://8080-dbdedceababaebceeafbfabbfffdeacfefabfc.premiumproject.examly.io';
 
 
  constructor(
    private enrollmentService: EnrollmentService,
    private courseService: CourseService,
    private http: HttpClient
  ) {}
 
  ngOnInit(): void {
 
    this.loadCourseMap();    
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
 
 
  private loadUserMap(userIds: number[]): void {
    this.usernameMap.clear();
 
    const uniqueIds = Array.from(new Set((userIds || []).filter(id => !!id)));
 
    if (uniqueIds.length === 0) return;
 
   
    const requests = uniqueIds.map(id =>
      this.http.get<any>(`${this.apiUrl}/api/profile/${id}`, { headers: this.getAuthHeaders() })
        .pipe(
          catchError(() => of(null))
        )
    );
 
    forkJoin(requests).subscribe((results: any[]) => {
      (results || []).forEach((u: any) => {
        if (!u) return;
 
        const id = Number(u?.UserId ?? u?.userId ?? u?.Id ?? u?.id ?? 0);
        const name = (u?.Username ?? u?.username ?? u?.Name ?? u?.name ?? u?.Email ?? u?.email ?? '').toString();
 
        if (id) this.usernameMap.set(id, name || `User-${id}`);
      });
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
 
       
        const ids = this.enrollments.map((e: any) => Number(e?.UserId ?? e?.userId ?? 0));
        this.loadUserMap(ids);
      },
      error: () => {
        this.loading = false;
        this.errorMessage = 'Failed to load enrollments.';
        setTimeout(() => (this.errorMessage = ''), 3000);
      }
    });
  }
 
  private filterForEducator(list: any[]): Enrollment[] {
 
    if (this.role === 'admin') return list as Enrollment[];
 
   
    return list as Enrollment[];
  }
 
 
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
 
  getUsername(e: any): string {
    const uid = Number(e?.UserId ?? e?.userId ?? 0);
    return this.usernameMap.get(uid) ?? `User-${uid || 'N/A'}`;
  }
 
  getCourseTitle(e: any): string {
    const cid = Number(e?.CourseId ?? e?.courseId ?? 0);
    return this.courseTitleMap.get(cid) ?? `Course-${cid || 'N/A'}`;
  }
 
 
  getEnrollmentDate(e: any): any {
    return e?.EnrollmentDate ?? e?.enrollmentDate ?? null;
  }
 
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
 