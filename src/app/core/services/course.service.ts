import { Injectable } from '@angular/core';
import { Course } from './models/course.model';

@Injectable({
  providedIn: 'root',
})
export class CourseService {
  private courses: Course[] = [
    {
      id: 1,
      title: 'Introduction to Angular',
      level: 'Beginner',
      category: 'Web Development',
      duration: 10,
      thumbnail: 'assets/thumbnails/angular.png',
      videoUrl: 'https://example.com/angular-intro',
      description: 'Learn the basics of Angular framework.',
    },
  ];

  getCourses(): Course[] {
    return [...this.courses];
  }

  getCourseById(id: number): Course | undefined {
    return this.courses.find((c) => c.id === id);
  }

  searchAndFilter(options: { q?: string; category?: string; level?: string }) {
    const { q = '', category = '', level = '' } = options;
    return this.courses.filter(
      (c) =>
        (q
          ? c.title.toLowerCase().includes(q.toLowerCase()) ||
            c.description.toLowerCase().includes(q.toLowerCase())
          : true) &&
        (category ? c.category === category : true) &&
        (level ? c.level === level : true)
    );
  }
}
