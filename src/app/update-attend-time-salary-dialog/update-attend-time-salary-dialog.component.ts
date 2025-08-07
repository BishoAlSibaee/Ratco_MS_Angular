import { Component, Inject } from '@angular/core';
import { Employee } from '../Employee';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { DashboardComponent } from '../dashboard/dashboard.component';
import { HttpClient } from '@angular/common/http';
import { AppComponent } from '../app.component';
import { ModifySalaryAttendLeaveComponent } from '../modify-salary-attend-leave/modify-salary-attend-leave.component';

@Component({
  selector: 'app-update-attend-time-salary-dialog',
  templateUrl: './update-attend-time-salary-dialog.component.html',
  styleUrls: ['./update-attend-time-salary-dialog.component.css']
})
export class UpdateAttendTimeSalaryDialogComponent {

  Employee:Employee
  updateEmployeeSalaryAttendLeaveUrl = AppComponent.MainUrlNew + "updateSalaryAndAttendanceTime.php"
  newSalary = 0
  newAttendTime = "00:00:00"
  newLeaveTime = "00:00:00"
  Message = ""

  constructor(
    public client: HttpClient,
    private dialogRef:MatDialogRef<UpdateAttendTimeSalaryDialogComponent>
  ) {
    this.Employee = new Employee(0,0,"","","","","",0,0,0,0,"","","","","","","","","","","",0,"","","","","",0,0,0,0,0,0,0,0,0,"","","","")
    if (ModifySalaryAttendLeaveComponent.SelectedEmployee != null) {
      this.Employee = ModifySalaryAttendLeaveComponent.SelectedEmployee
    }
  }

  ngOnInit() {
  }

  save() {
    this.Message = ""
    let params = new FormData()
    params.append("EmpID", this.Employee.id.toString())
    if (this.newSalary == 0 || this.newSalary == undefined) {
      params.append("Salary" , this.Employee.Salary.toString())
    }
    else{
      params.append("Salary" , this.newSalary.toString())
    }
    if (this.newAttendTime == "00:00:00") {
      params.append("AttendanceTime", this.Employee.AttendanceTime)
    }
    else {
      params.append("AttendanceTime", this.newAttendTime)
    }
    if (this.newLeaveTime == "00:00:00") {
      params.append("LeaveTime", this.Employee.LeaveTime)
    }
    else {
      params.append("LeaveTime", this.newLeaveTime)
    }
    
    this.client.post(this.updateEmployeeSalaryAttendLeaveUrl,params).subscribe({next:(result)=>{
      console.log(result)
        if (result == "1") {
          if (this.newSalary != 0 ) {
            this.Employee.Salary = this.newSalary
          }
          if (this.newAttendTime != "00:00:00") {
            this.Employee.AttendanceTime = this.newAttendTime
          }
          if (this.newLeaveTime != "00:00:00") {
            this.Employee.LeaveTime = this.newLeaveTime
          }
          
          this.dialogRef.close()
        }
        else {
          this.Message = "failed to save"
        }
    },error:(error)=>{
      console.log(error)
      this.Message = "failed to save " + error
    }})
  }

}
