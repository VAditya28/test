import { Component } from '@angular/core';
import { LayoutModule } from '../layout-module';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-footer',
  imports: [ LayoutModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {

}
