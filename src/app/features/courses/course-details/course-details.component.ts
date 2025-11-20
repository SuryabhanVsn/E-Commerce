import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CourseService } from '../../../core/services/course.service';
import { ProgressService } from '../../../core/services/progress.service';
import { Course } from '../../../core/services/models/course.model';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

// @Component({
//   selector: 'app-course-details',
//   imports: [],
//   templateUrl: './course-details.component.html',
//   styleUrl: './course-details.component.css',
// })
// export class CourseDetailsComponent implements OnInit {
//   course!: Course;
//   safeUrl!: SafeResourceUrl;
//   constructor(
//     private route: ActivatedRoute,
//     private courseService: CourseService,
//     public progressService: ProgressService,
//     private sanitizer: DomSanitizer
//   ) {}

//   ngOnInit(): void {
//     const id = +this.route.snapshot.paramMap.get('id')!;
//     this.course = this.courseService.getCourseById(id)!;
//     if (this.course) {
//       this.safeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.course.videoUrl);
//     }
//   }
//     mark(Status: 'in-progress' | 'completed') {
//       if (!this.course) return;
//       this.progressService.setStatus(this.course.id, Status);
//     }
// }

@Component({
  selector: 'app-course-details',
  templateUrl: './course-details.component.html',
  styleUrls: ['./course-details.component.css']
})
export class CourseDetailsComponent implements OnInit {
  course?: Course;
  safeUrl?: SafeResourceUrl;

  constructor(
    private route: ActivatedRoute,
    private cs: CourseService,
    public progress: ProgressService,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.course = this.cs.getCourseById(id);
    if (this.course) {
      this.safeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(this.course.videoUrl);
    }
  }

  mark(status: 'completed' | 'in-progress') {
    if (!this.course) return;
    this.progress.setStatus(this.course.id, status);
  }
}
