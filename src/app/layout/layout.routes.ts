import { Routes } from '@angular/router';
import { Roles } from '../roles/roles';
import { Student } from '../student/student';
import { Header } from './header/header';
import { Footer } from './footer/footer';

export const routes: Routes = [
  {
      path: "student",  component: Student, title: 'Student Page'
  },
  {
      path: "roles",  title: 'Roles Page', component: Roles
    },
  {
     path:"", component: Header, title: 'Home Page'
  },
  {
      path: "header", component: Header, title: 'Header Page'
  },
  {
      path:"footer", component:Footer, title: 'Footer Page'
  },
  {
      path: "**", redirectTo: "", pathMatch: "full"
  }
    
];
