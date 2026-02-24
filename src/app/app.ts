import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { LayoutModule } from './layout/layout-module';
import  { Header } from './layout/header/header';
import { Footer } from "./layout/footer/footer";
import { Roles } from './roles/roles';
import { Output } from '@angular/core';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, MatSlideToggleModule, Header, LayoutModule, Footer, ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('MatApp');
constructor(private readonly http: HttpClient) {

}

Parentmessage: string= "Hello from parent component!";
messagefromchild(receivedmessage: any){
  console.log('Message received from child component:', receivedmessage);

}

fetchData() {
  this.http.get('https://api.example.com/data').subscribe({
    next: (data) => {
      console.log('Data fetched successfully:', data);
    },
    error: (error) => {
      console.error('Error fetching data:', error);
    }
  });
}

}