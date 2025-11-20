import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CourseDetailsComponent } from "./features/courses/course-details/course-details.component";
import { CourseCardComponent } from "./features/courses/course-card/course-card.component";
import { CourseListComponent } from "./features/courses/course-list/course-list.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CourseDetailsComponent, CourseCardComponent, CourseListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'E-Commerce';
}
