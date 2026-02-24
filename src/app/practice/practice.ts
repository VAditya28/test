import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CustompipePipe } from '../custompipe-pipe';
import { Observable, range } from 'rxjs';
import { error } from 'console';

@Component({
  selector: 'app-practice',
  imports: [CommonModule,FormsModule,CustompipePipe],
  templateUrl: './practice.html',
  styleUrl: './practice.css',
})
export class Practice {

  Data: string = "Hello World";
  date: Date = new Date();
  name: string = "John Doe";
  gender: string = "male";
  dob: Date = new Date(1990, 5, 15); // Example date of birth

  Counter: number = 0;
  Inc(){
    this.Counter++;

  }
  dec(){
    this.Counter--;
  }

  Text: string=" some random text";



  obsereexampple(){
  const source= range(1,10);

  const myobs= { 
    next: (x: number) => console.log("next value from source is"+ x),
    error: (err:any) => console.error("error from source is"+ err),
  complete: () => console.log("source is completed") , 
  
  };


  source.subscribe(myobs);
  
  
  
  }








}
