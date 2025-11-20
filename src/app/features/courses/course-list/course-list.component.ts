import { Component, OnInit } from '@angular/core';
import { CourseService } from '../../../core/services/course.service';
import { Course } from '../../../core/services/models/course.model';
import { FormsModule } from '@angular/forms';
import { CourseCardComponent } from "../course-card/course-card.component"; 

@Component({
  selector: 'app-course-list',
  imports: [FormsModule, CourseCardComponent],
  templateUrl: './course-list.component.html',
  styleUrl: './course-list.component.css'
})
export class CourseListComponent implements OnInit {
  courses: Course[] = [];
  filteredCourses: Course[] = [];

  search = '';
  selectedCategory = '';
  selectedLevel = '';

  categories: string[] = [];
  levels: string[] = ['Beginner', 'Intermediate', 'Advanced'];

  constructor(private courseService: CourseService) {}

  ngOnInit(): void {
    this.courses = this.courseService.getCourses();
    this.categories = Array.from(new Set(this.courses.map(c => c.category)));
    this.applyFilters();
  }

  applyFilters(): void{
    this.filteredCourses = this.courseService.searchAndFilter({
      q: this.search,
      category: this.selectedCategory,
      level: this.selectedLevel
    });
  }
}
