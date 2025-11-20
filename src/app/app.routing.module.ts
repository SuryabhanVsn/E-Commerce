import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { CourseListComponent } from "./features/courses/course-list/course-list.component";
import { CourseDetailsComponent } from "./features/courses/course-details/course-details.component";

const routes: Routes = [
    {path: ' ', component: CourseListComponent}, //Home route
    {  path: 'course/:id', component: CourseDetailsComponent}, // course detail route
    // fallback route if wrong URL:
    { path: '**', redirectTo: ' ' }
];

@NgModule({
    imports: [RouterModule.forRoot(routes)],
    exports: [RouterModule]
})
export class AppRoutingModule {}