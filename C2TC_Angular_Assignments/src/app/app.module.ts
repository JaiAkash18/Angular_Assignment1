import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { App } from './app';             // ✅ Make sure App is standalone
import { Student } from './student/student'; // ✅ Student also standalone

@NgModule({
  imports: [
    BrowserModule,
    FormsModule,
    App,
    Student  // ✅ Use in routes or templates
  ],
  bootstrap: []  // ✅ Bootstrap the standalone App component
})
export class AppModule {}
