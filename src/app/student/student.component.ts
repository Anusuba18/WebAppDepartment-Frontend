import { Component, OnInit } from '@angular/core';
import { StudentService } from '../services/student.service';
import { DepartmentService } from '../services/department.service';

@Component({
  selector: 'app-student',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.css']
})
export class StudentComponent implements OnInit {

  students: any[] = [];
  departments: any[] = [];
  student: any = {};

  constructor(
    private studentService: StudentService,
    private deptService: DepartmentService
  ) {}

  ngOnInit() {
    this.loadStudents();
    this.loadDepartments();
  }

  loadStudents() {
    this.studentService.getAll().subscribe(data => {
      this.students = data;
    });
  }

  loadDepartments() {
    this.deptService.getAll().subscribe(data => {
      this.departments = data;
    });
  }

  save() {
    this.studentService.add(this.student).subscribe(() => {
      this.student = {};
      this.loadStudents();
    });
  }

  delete(id: number) {
    this.studentService.delete(id).subscribe(() => {
      this.loadStudents();
    });
  }
}

