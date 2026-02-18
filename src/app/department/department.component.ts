import { Component, OnInit } from '@angular/core';
import { DepartmentService } from '../services/department.service';

@Component({
  selector: 'app-department',
  templateUrl: './department.component.html',
  styleUrls: ['./department.component.css']
})
export class DepartmentComponent implements OnInit {

  departments: any[] = [];
  dept: any = {};

  constructor(private deptService: DepartmentService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.deptService.getAll().subscribe(data => {
      this.departments = data;
    });
  }

  save() {
    this.deptService.add(this.dept).subscribe(() => {
      this.dept = {};
      this.load();
    });
  }

  delete(id: number) {
    this.deptService.delete(id).subscribe(() => {
      this.load();
    });
  }

  
}

