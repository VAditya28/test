import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { LayoutModule } from './app/layout/layout-module';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
