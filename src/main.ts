import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
// 1. Change 'App' to 'AppComponent' here
import { AppComponent } from './app/app';

// 2. Change 'App' to 'AppComponent' here
bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));