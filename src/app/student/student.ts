import { Component } from '@angular/core';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatButtonModule} from '@angular/material/button';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-student',
  imports: [MatFormFieldModule, MatButtonModule, RouterLink],
  templateUrl: './student.html',
  styleUrl: './student.css',
})
export class Student {

}
