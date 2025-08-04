import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student.html',
  styleUrls: ['./student.css']
})
export class Student {
  student = {
    name: '',
    course: 'Angular',
    age: 21,
    joiningDate: new Date(),
    fees: 15000,
    isActive: true
  };

  
  toggleStatus() {
    this.student.isActive = !this.student.isActive;
  }
}

