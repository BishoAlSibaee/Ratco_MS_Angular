import { Component } from '@angular/core';
import { Employee } from '../Employee';
import { AppComponent } from '../app.component';
import { HttpClient } from '@angular/common/http';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { DashboardComponent } from '../dashboard/dashboard.component';
import { UpdateAttendTimeSalaryDialogComponent } from '../update-attend-time-salary-dialog/update-attend-time-salary-dialog.component';

@Component({
  selector: 'app-modify-salary-attend-leave',
  templateUrl: './modify-salary-attend-leave.component.html',
  styleUrls: ['./modify-salary-attend-leave.component.css']
})
export class ModifySalaryAttendLeaveComponent {
  Employees:Employee[] = []
  getEmployeesUrl = AppComponent.MainUrl + "getAllEmps.php"
  static SelectedEmployee:Employee|null = null


  constructor(
    private client:HttpClient,
    private dialog:MatDialog,
    private router: Router,
  ) {
  }

  ngOnInit() {
    this.getAllEmployees()
  }

  getAllEmployees() {
    this.client.get<Employee[]>(this.getEmployeesUrl).subscribe({next:(result)=>{
      console.log(result)
      this.Employees = result
    },error:(error)=>{
      console.log(error)
    }})
  }

  updateEmployee(employee:Employee) {
    let conf = new MatDialogConfig()
    conf.width = "60%"
    ModifySalaryAttendLeaveComponent.SelectedEmployee = employee
    this.dialog.open(UpdateAttendTimeSalaryDialogComponent,conf)
  }
}
