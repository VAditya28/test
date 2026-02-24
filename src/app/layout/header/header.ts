import { Component, Output } from '@angular/core';
import { LayoutModule } from '../layout-module';
import {MatSidenavModule} from '@angular/material/sidenav';
import { RouterLink } from "@angular/router";
import { Input } from '@angular/core';
import { EventEmitter } from 'stream';

@Component({
  selector: 'app-header',
  imports: [LayoutModule, MatSidenavModule, RouterLink,],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

  @Input() captureparent="";

@Output() sendtoparentevent = new EventEmitter<any>();

returnmessage(){
  this.sendtoparentevent.emit("Hello from child component!");
}


}
