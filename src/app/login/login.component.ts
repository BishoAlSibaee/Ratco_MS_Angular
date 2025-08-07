import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Department } from '../Department';
import { JsonPipe } from '@angular/common';
import { AppComponent } from '../app.component';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { MessageDialogComponent } from '../message-dialog/message-dialog.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  Departments:Department[] = [] 
  Department:Department = new Department(0,"")
  User=""
  Password=""
  Message = ""
  loginUrl = "https://ratco-solutions.com/RatcoManagementSystem/LoginEmployee.php"
  getDepartmentsUrl = "https://ratco-solutions.com/RatcoManagementSystem/getDepartments.php"

  constructor(
    private client:HttpClient,
    private dialog:MatDialog,
    private router: Router,
  ) 
  {
    this.getDepartments()
  }

  onChange($event:Event) {
    
  }

  getDepartments() {
    this.client.get<Department[]>(this.getDepartmentsUrl).subscribe({next:(result)=>{
      console.log(result)
      this.Departments = result
    },error:(error)=>{
      console.log(error)
    }})
  }

  login() {
    this.Message = ""
    if (this.User == "") {
      this.Message = "ادخل المستخدم"
      return
    }
    if (this.Password == "") {
      this.Message = "ادخل كلمة المرور"
      return
    }
    if (this.Department.Department == "") {
      this.Message = "اختر القسم الذي تعمل به"
      return
    }

    let params = new FormData()
    params.append("user", this.User)
    params.append("password", this.Password)
    params.append("department", this.Department.Department)
    this.client.post(this.loginUrl, params).subscribe({next:(result)=>{
      console.log(result)
      if (result == 0) {
        let dcon = new MatDialogConfig()
        dcon.data = {"Title":"error","Message":"لا يوجد مستخدم متوافق مع البيانات"}
        dcon.width = "60%"
        this.dialog.open(MessageDialogComponent,dcon)
      }
      else {
        let x = JSON.stringify(result)
        AppComponent.USER = JSON.parse(x)
        this.router.navigate(["dashboard"])
      }
    },error:(error)=>{
      console.log(error)
    }})
  }

}
