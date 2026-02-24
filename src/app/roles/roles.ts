import { Component } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import { RouterLink } from "@angular/router";
import { Service } from '../service';
import { FormsModule } from '@angular/forms';
import {MatTableModule} from '@angular/material/table';
import { CommonModule } from '@angular/common';
import {MatPaginatorModule} from '@angular/material/paginator';
import{ Input } from '@angular/core';






@Component({
  selector: 'app-roles',
  imports: [MatButtonModule, RouterLink, FormsModule,CommonModule, MatTableModule, MatPaginatorModule],
  templateUrl: './roles.html',
  styleUrl: './roles.css',
})
export class Roles {

products:any;
constructor(private service: Service) {

  
}


@Input() captureparent="";

ngOnInit(){
  this.getproductlist(this.service);
}

getproductlist(Observable: any){
  this.service.getdata<any>().subscribe({
    next: (data) => {
      this.products = data;
    },
    error: (error) => {
      if(error.status === 404){
        console.error('Product data not found.');
        return;

      }
      else{
        console.error('An unexpected error occurred:', error);
      }
      console.error('Error fetching product data:', error);
    }
  });
}

postproductdata(data:any){
  this.service.postdata<any>(data).subscribe({
    next: (response) => {
      console.log('Product data posted successfully:', response);
    },
    error: (error) => {
      console.error('Error posting product data:', error);
    }
  });
}


}