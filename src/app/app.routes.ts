import { Routes } from '@angular/router';
import { Student } from './student/student';
import { Roles } from './roles/roles';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Practice } from './practice/practice';

export const routes: Routes = [
{
    path: "students",  component: Student, title: 'Student Page'
},
{
    path: "roles", title: 'Roles Page', component: Roles
},
{
   path:"", component: Home, title: 'Home Page'
},
{
   path:"about", component: About, title: 'About Page'
},
{
   path:"contact", component: Contact, title: 'Contact Page'
},
{
   path:"practice", component: Practice, title: 'Practice Page'
},


{
    path: "**", redirectTo: "", pathMatch: "full"
}
    
];
