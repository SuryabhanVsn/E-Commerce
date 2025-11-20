import { Component, Input } from '@angular/core';
import { Course } from '../../../core/services/models/course.model';
import { Router } from '@angular/router';
import { ProgressService } from '../../../core/services/progress.service';

// @Component({
//   selector: 'app-course-card',
//   imports: [],
//   templateUrl: './course-card.component.html',
//   styleUrl: './course-card.component.css'
// })
// export class CourseCardComponent {
//   @Input() course!: Course;

//   constructor(
//     private router: Router,
//     public progress: ProgressService
//   ) {}

//   openDetails() {
//     this.router.navigate(['/course', this.course.id]);
//   }
// }


@Component({
  selector: 'app-course-card',
  templateUrl: './course-card.component.html',
  styleUrls: ['./course-card.component.css']
})
export class CourseCardComponent {
  @Input() course?: Course;  // optional to prevent undefined errors

  constructor(private router: Router, public progress: ProgressService) {}

  openDetails() {
    if (!this.course) return; 
    this.router.navigate(['/course', this.course.id]);
  }
}
