import { Component, OnInit } from '@angular/core';
import { Student } from '../models/student';
import { StudentService } from '../services/student.service';

@Component({
  selector: 'app-students',
  templateUrl: './students.component.html',
  styleUrl: './students.component.css'
})
export class StudentsComponent implements OnInit {
  students: Student[] = [];
  backup: Student[] = [];
  constructor(private studentService: StudentService) { }
  ngOnInit() {
    this.studentService.getAll().subscribe(data => { this.students = data; this.backup = [...data]; });
  }
  sortByFirstName() {
    this.studentService.getSorted().subscribe(data => this.students = data);
    console.log(this.students);
  }
  reset() {
    this.students = [...this.backup];
  }
}
