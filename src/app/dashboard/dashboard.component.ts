import { Component } from '@angular/core';
import { Employee } from '../Employee';
import { AppComponent } from '../app.component';
import { HttpClient } from '@angular/common/http';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { UpdateAttendTimeSalaryDialogComponent } from '../update-attend-time-salary-dialog/update-attend-time-salary-dialog.component';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {

  Me:Employee

  constructor(
    private client:HttpClient,
    private dialog:MatDialog,
    private router: Router,
  ) {
    this.Me = AppComponent.USER
  }

  ngOnInit() {
  }

  goToEmployees() {
    this.router.navigate(['employees'])
  }

  goToAttend() {
    this.router.navigate(['newAttend'])
  }


}
