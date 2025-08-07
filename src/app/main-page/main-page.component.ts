import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Employee } from '../Employee';
import { AppComponent } from '../app.component';
import { Attendance } from '../Attendance';
import { Vacation } from '../Vacation';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { MessageDialogComponent } from '../message-dialog/message-dialog.component';
import { ExitRequest } from '../ExitRequest';
import { WorkDay } from '../WorkDay';

@Component({
  selector: 'app-main-page',
  templateUrl: './main-page.component.html',
  styleUrls: ['./main-page.component.css']
})
export class MainPageComponent {

  getEmployeesUrl="https://ratco-solutions.com/RatcoManagementSystem/getAllEmps.php"
  getEmployeeAttendanceUrl = "https://ratco-solutions.com/RatcoManagementSystem/getEmpAttendance.php"
  getEmployeeVacation = "https://ratco-solutions.com/RatcoManagementSystem/getEmployeeActiveVacations.php"
  getEmployeeExitsUrl = "https://ratco-solutions.com/RatcoManagementSystem/getExiteRequestsByDate.php"
  Employees:Employee[] = []
  Employee:Employee = new Employee(0,0,"","","","","",0,0,0,0,"","","","","","","","","","","",0,"","","","","",0,0,0,0,0,0,0,0,0,"","","","")
  Attendances:Attendance[] = []
  FilteredAttendances:Attendance[] = []
  SelectedAttendanceTime:number=0
  AttendancesTimes:number[] = [6,6.30,7,7.30,8,8.30,9,9.30,10]
  StartDate
  EndDate
  start=""
  end=""
  LateHours = ""
  Message = ""
  MinutesCounter=0
  Vacations:Vacation[] = []
  Exits:ExitRequest[] = []
  VacationDays:Date[] = []
  SelectedDays:Date[] = []
  WorkDays:WorkDay[] = []
  Absences:string[] = []
  loading = false

  constructor
  (
    public client: HttpClient,
    private dialog:MatDialog,
  ) 
  {
    this.getEmployees()
    this.StartDate = new Date()
    this.EndDate = new Date()
    console.log("compare "+this.compareDate("2023-09-01","2023-9-01"))
  }

  getEmployees() {
    this.client.get<Employee[]>(this.getEmployeesUrl).subscribe({next:(result)=>{
      console.log(result)
      this.Employees = result
      AppComponent.Employees = result
    },error:(error)=>{
      console.log(error.getMessage())
    }})
  }

  onChange($event:Event) {
    this.clear()
  }

  onChangeDate() {
    console.log("dates changed")
  }

  getSelectedDays() {
    this.SelectedDays = []
    this.WorkDays = []
    let ss = new Date(this.StartDate.getFullYear()+"-"+(this.StartDate.getMonth()+1)+"-"+this.StartDate.getDate())
    while (this.EndDate >= ss) {
      this.SelectedDays.push(ss)
      let sss = ss.getTime()
      ss = new Date(sss+(1000*60*60*24))
    }
    for (let d of this.SelectedDays) {
      let wd = new WorkDay(d)
      this.WorkDays.push(wd)
    }
    console.log(this.SelectedDays)
  }

  async getEmployeeAttendance() {
    let params = new FormData()
    params.append("EmpID", this.Employee.id.toString())
    params.append("Start", this.start)
    params.append("End", this.end)
    let xx = await this.client.post<Attendance[]>(this.getEmployeeAttendanceUrl, params).toPromise()
    if (xx != undefined) {
      this.Attendances = xx
      console.log("attendances")
      console.log(this.Attendances)
      this.FilteredAttendances = this.filterAttendances(this.Attendances)
      console.log("filtered attendances")
      console.log(this.FilteredAttendances)
    }
    

    // this.client.post<Attendance[]>(this.getEmployeeAttendanceUrl, params).subscribe({
    //   next: (result) => {
    //     this.Attendances = result
    //     let index = 0;
    //     while (index < this.Attendances.length) {
    //       let x = this.searchForDate(this.Attendances, this.Attendances[index].Date, this.Attendances[index])
    //       if (x > -1) {
    //         this.Attendances.splice(x, 1)
    //       }
    //       else {
    //         this.FilteredAttendances.push(this.Attendances[index]);
    //         index++;
    //       }
    //     }
    //     console.log("attendances")
    //     console.log(this.FilteredAttendances)
    //   }, error: (error) => {
    //     console.log(error.getMessage())
    //     let dcon = new MatDialogConfig()
    //     dcon.data = { "Title": "error", "Message": "لا يمكن جلب بيانات الموظفين " + error };
    //     dcon.width = "60%";
    //     this.dialog.open(MessageDialogComponent, dcon);
    //   }
    // })
  }

  async getVacations() {
    let params = new FormData()
    params.append("id",this.Employee.id.toString())
    params.append("start",this.start)
    params.append("end",this.end)
    let result = await this.client.post(this.getEmployeeVacation, params).toPromise()
    if (result != "0") {
      console.log("vacations")
      console.log(result)
      let x = JSON.stringify(result)
      this.Vacations = JSON.parse(x)
    }
    // await this.client.post(this.getEmployeeVacation, params).subscribe({next:(result)=>{
    //   if (result != "0") {
    //     console.log("vacations")
    //     console.log(result)
    //     let x = JSON.stringify(result)
    //     this.Vacations = JSON.parse(x)
    //   }
    // },error:(error)=>{
    //   console.log(error)
    // }})
  }

  async getExits() {
    let params = new FormData()
    params.append("id", this.Employee.id.toString())
    params.append("start", this.start)
    params.append("end", this.end)
    let result = await this.client.post(this.getEmployeeExitsUrl,params).toPromise()
    if (result != 0) {
      let x = JSON.stringify(result)
      this.Exits = JSON.parse(x)
      console.log("exits")
      console.log(this.Exits)
    }
  }

  async getAttendances() {
    this.clear()
    if (this.Employee.id == 0) {
      this.Message = "يرجى اختيار الموظف"
      return
    }
    if (this.SelectedAttendanceTime == 0) {
      this.Message = "يرجى اختيار وقت الدوام"
      return
    }
    this.start = this.StartDate.getFullYear()+"-"+(this.StartDate.getMonth()+1)+"-"+this.StartDate.getDate()
    this.end = this.EndDate.getFullYear()+"-"+(this.EndDate.getMonth()+1)+"-"+this.EndDate.getDate()
    this.loading = true
    this.getSelectedDays()
    await this.getEmployeeAttendance()
    await this.getVacations()
    await this.getExits()
    this.calculateWeekends()
    this.calculateVacationDays()
    this.calculateAbsence()
    this.calculateLate()
    this.calculateExit()
    this.calculateTotalLateMinutes()
    this.loading = false
  }

  calculateWeekends() {
    console.log("calc weekend")
    for (let wd of this.WorkDays) {
      if (wd.Date.getDay() == 5) {
        wd.WeekEnd = true
      }
    }
  }

  calculateVacationDays() {
    console.log("calc vacation")
    console.log(this.Vacations)
    let vd:VacationDate[] = []
    for (let v of this.Vacations) {
      let xx = this.getVacationDays(v)
      for (let a of xx) {
        vd.push(new VacationDate(a,v))
      }
      //console.log(xx)
      //vd = vd.concat(xx)
    }
    console.log("v days")
    console.log(vd)
    for (let wd of this.WorkDays) {
      for (let i=0; i<vd.length;i++) {
        let d1 = this.getStringDate(vd[i].Date)
        let d2 = this.getStringDate(wd.Date)
        if (AppComponent.compareDate(d1, d2)) {
          wd.Vacation = true
          wd.VacationText = "اجازة رقم "+vd[i].Vacation.id+" من "+vd[i].Vacation.StartDate+" الى "+vd[i].Vacation.EndDate
        }
      }
    }
  }

  calculateAbsence() {
    console.log("calc absence")
    for (let wd of this.WorkDays) {
      let x = wd.isAttendanced(this.FilteredAttendances)
      if (x) {
        wd.Absence = false
      }
      else {
        wd.Absence = true
        this.Absences.push(wd.Date.getFullYear()+"-"+(wd.Date.getMonth()+1)+"-"+wd.Date.getDate())
      }
    }
  }

  calculateLate() {
    console.log("calc late")
    for (let wd of this.WorkDays) {
      if (wd.Absence == false && wd.Vacation == false && wd.WeekEnd == false) {
        if (wd.isAttendanced(this.FilteredAttendances)) {
          let att = wd.getAttendance(this.FilteredAttendances)
          let vv = this.getWorkTime()
          let tt = this.isLate(vv,att)
          wd.Late = tt
          wd.LateMillies = this.getLateMillies(this.getWorkTime(),att)
          wd.LateMinutes = this.getLateMinutes(this.getWorkTime(),att)
        }
      }
    }
  }

  calculateExit() {
    console.log("calc exit")
    for (let wd of this.WorkDays) {
      if (wd.isHasExit(this.Exits)) {
        wd.Exit = true
        let er = wd.getExit(this.Exits)
        wd.ExitMinutes = this.getExitMinutes(er)
        wd.Exitstart = er.Time
        wd.ExitEnd = er.BackTime
      }
      
    }
  }

  calculateTotalLateMinutes() {
    for (let wd of this.WorkDays) {
      if (wd.Late && wd.Exit) {
        if (wd.LateMinutes > 0) {
          if (wd.LateMinutes > wd.ExitMinutes) {
            wd.TotalLateMinutes = wd.LateMinutes - wd.ExitMinutes
          }
          else {
            wd.TotalLateMinutes = 0
          }
        }
        else {
          wd.TotalLateMinutes = 0
        }
      }
      else if (wd.Late && !wd.Exit) {
        wd.TotalLateMinutes = wd.LateMinutes
      }
      else if (!wd.Late && wd.Exit) {
        wd.TotalLateMinutes = 0
      }
      else {
        wd.TotalLateMinutes = 0
      }
      this.MinutesCounter = this.MinutesCounter + wd.TotalLateMinutes
    }
  }

  getStatus(wd:WorkDay) {
    if (wd.WeekEnd) {
      return "اجازة نهاية الاسبوع"
    }
    else if(wd.Vacation) {
      return "اجازة"
    }
    else if (wd.Absence) {
      return "غياب"
    }
    else if (wd.Late) {
      return "متاخر"
    }
    else {
      return "حضور"
    }
  }

  getExitStatus(wd:WorkDay) {
    if (wd.Exit) {
      return " يوجد من "+wd.Exitstart+" الى "+wd.ExitEnd
    }
    return ""
  }

  getLateMinutesText(mm:number) {
    if (mm == 0) {
      return ""
    }
    return mm+" دقيقة"
  }

  getExiteMinutesText(mm:number) {
    if (mm == 0) {
      return ""
    }
    return mm+" دقيقة"
  }

  getHoursLateText(x:number) {
    if (x == 0) {
      return "لا يوجد تاخير"
    }
    else if (x <60) {
      return x + " دقائق"
    }
    else {
      let zz = Math.trunc(x / 60)
      let y = x % 60
      return zz + " ساعة " + y + " دقائق"
    }
  }

  getOperation(operation:number) {
    if (operation == 0) {
      return "خروج"
    }
    else if (operation == 2) {
      return ""
    }
    return "دخول"
  }

  setOperationColor(operation:number) {
    if (operation == 0) {
      return "red"
    }
    return "green"
  }

  searchForDate(atts:Attendance[],date:string,attt:Attendance) {
    for (let i=0;i< atts.length;i++) {
      if (atts[i] != attt){
        if (AppComponent.compareDate(atts[i].Date, date) && atts[i].Operation == attt.Operation) {
          return i
        }
      }
    }
    return -1
  }

  getIfLate(att:Attendance) {
    let timee = "00:00:00"
    switch (this.SelectedAttendanceTime) {
      case this.AttendancesTimes[0] :
        timee = "06:0:0"
        break
      case this.AttendancesTimes[1] :
        timee = "06:30:0"
        break
      case this.AttendancesTimes[2] :
        timee = "07:00:0"
        break
      case this.AttendancesTimes[3] :
        timee = "07:30:0"
        break
      case this.AttendancesTimes[4] :
        timee = "08:00:0"
        break
      case this.AttendancesTimes[5] :
        timee = "08:30:0"
        break
      case this.AttendancesTimes[6] :
        timee = "09:00:0"
        break
      case this.AttendancesTimes[7] :
        timee = "09:30:0"
        break
      case this.AttendancesTimes[8] :
        timee = "10:00:0"
        break
    }

    let date = new Date(att.Date+" "+att.Time)
    
    let workTime = new Date(att.Date+" "+timee) 
    if (date > workTime && att.Operation == 1) {
      if (this.searchDateInVacationDays(date)) {
          return "اجازة"
      }
      return "تاخير"
    }
    return ""
  }

  setStatusColor(result:string) {
    if (result == "اجازة نهاية الاسبوع") {
      return "green"
    }
    else if (result == "اجازة") {
      return "purple"
    }
    else if (result == "غياب") {
      return "red"
    }
    else if (result == "متاخر") {
      return "blue"
    }
    return "black"
  }

  getLateMinutesccc(att:Attendance) {
    let timee = "00:00:00"
    switch (this.SelectedAttendanceTime) {
      case this.AttendancesTimes[0] :
        timee = "06:0:0"
        break
      case this.AttendancesTimes[1] :
        timee = "06:30:0"
        break
      case this.AttendancesTimes[2] :
        timee = "07:00:0"
        break
      case this.AttendancesTimes[3] :
        timee = "07:30:0"
        break
      case this.AttendancesTimes[4] :
        timee = "08:00:0"
        break
      case this.AttendancesTimes[5] :
        timee = "08:30:0"
        break
      case this.AttendancesTimes[6] :
        timee = "09:00:0"
        break
      case this.AttendancesTimes[7] :
        timee = "09:30:0"
        break
      case this.AttendancesTimes[8] :
        timee = "10:00:0"
        break
    }
    let date = new Date(att.Date+" "+att.Time)
    let workTime = new Date(att.Date+" "+timee) 
    let defrence = date.getTime() - workTime.getTime()
    let seconds = Math.floor(defrence / 1000)
    let minutes = Math.floor(seconds / 60 )

    if (this.searchDateInVacationDays(date)) {
      return 0
    }
  
    if (att.Operation == 1 && minutes > 0) {
      this.MinutesCounter = this.MinutesCounter + minutes
      return minutes
    }
    return 0
  }

  setHours(total:number) {
    if (total == 0) {
      this.LateHours = "لا يوجد تاخير"
    }
    else if (total < 60) {
      this.LateHours = total + " دقائق"
    }
    else if (total >= 60) {
      let x = Math.trunc(total / 60) //Math.round(total / 60) 
      let y = total % 60
      this.LateHours = x + " ساعة " + y + " دقائق"
    }
    return this.LateHours
  } 

  getVacationsDays(vacs:Vacation[]) {
    try{
    for (let vac of vacs) {
      let s = new Date(vac.StartDate)
      let e = new Date(vac.EndDate)
      while (e >= s) {
        this.VacationDays.push(s)
        let sss = s.getTime()
        s = new Date(sss+(1000*60*60*24))
      }
    }
  }
  catch(e){
    console.log(e)
  }
    console.log(this.VacationDays)
  }

  searchDateInVacationDays(day:Date) {
    let d = day.getFullYear()+"-"+(day.getMonth()+1)+"-"+day.getDate()
    for (let dd of this.VacationDays) {
        let d1 = dd.getFullYear()+"-"+(dd.getMonth()+1)+"-"+dd.getDate()
        if (d == d1) {
          return true
        }
    }
    return false
  }

  clear() {
    this.Message = ""
    this.MinutesCounter = 0
    this.Vacations = []
    this.VacationDays = []
    this.Exits = []
    this.Attendances = []
    this.FilteredAttendances = []
    this.WorkDays = []
    this.Absences = []
  }

  getStringDate(date:Date) {
    return date.getFullYear()+"-"+(date.getMonth()+1)+"-"+date.getDate()
  }

  getWeekDay(date:Date) {
    switch (date.getDay()) {
      case 0:
        return "الاحد"
      case 1:
          return "الاثنين"
      case 2:
        return "الثلاثاء"
      case 3:
        return "الاربعاء"
      case 4:
        return "الخميس"
      case 5:
        return "الجمعة"
      case 6:
        return "السبت"
      default :
        return ""
    }
  }

  searchWorkDayInAttendances(atts:Attendance[],wd:WorkDay) {
    for (let att of atts) {
      let d = this.getStringDate(wd.Date)
      if (d == att.Date) {
        return true
      }
    }
    return false
  }

  searchWorkDayInExits(exits:ExitRequest[],wd:WorkDay) {
    for (let e of exits) {
      let d = this.getStringDate(wd.Date)
      if (d == e.Date) {
        return true
      }
    }
    return false
  }

  getWorkTime() {
    let timee = "00:00:00"
    switch (this.SelectedAttendanceTime) {
      case this.AttendancesTimes[0] :
        timee = "06:0:0"
        break
      case this.AttendancesTimes[1] :
        timee = "06:30:0"
        break
      case this.AttendancesTimes[2] :
        timee = "07:00:0"
        break
      case this.AttendancesTimes[3] :
        timee = "07:30:0"
        break
      case this.AttendancesTimes[4] :
        timee = "08:00:0"
        break
      case this.AttendancesTimes[5] :
        timee = "08:30:0"
        break
      case this.AttendancesTimes[6] :
        timee = "09:00:0"
        break
      case this.AttendancesTimes[7] :
        timee = "09:30:0"
        break
      case this.AttendancesTimes[8] :
        timee = "10:00:0"
        break
    }
    return timee
  }

  getVacationDays(v:Vacation) {
    let days:Date[] = []
    let start = new Date(v.StartDate)
    let end = new Date(v.EndDate)  
    while (end >= start) {
        days.push(start)
        let millies = start.getTime()
        start = new Date(millies+(1000*60*60*24))
    }
    return days
  }

  compareDate(date1:string,date2:string) {
    let d1 = new Date(date1)
    let d2 = new Date(date2)
    let dd1 = d1.getFullYear()+"-"+(d1.getMonth()+1)+"-"+d1.getDate()
    let dd2 = d2.getFullYear()+"-"+(d2.getMonth()+1)+"-"+d2.getDate()
    if (dd1 == dd2) {
      return true
    }
    return false
  }

  filterAttendances(atts:Attendance[]) {
    let fatts :Attendance[] = []
    let index = 0;
    while (index < atts.length) {
      let x = this.searchForDate(atts, atts[index].Date, atts[index])
      if (x > -1) {
        atts.splice(x, 1)
      }
      else {
        fatts.push(atts[index]);
        index++;
      }
    }
    return fatts
  }

  isLate(workTime:string,att:Attendance) {
    let attt = new Date(att.Date+" "+att.Time)
    let attTime = new Date(att.Date+" "+workTime)
    if (attt > attTime && att.Operation == 1) {
        return true
    }
    return false
  }

  getLateMillies(workTime:string,attt:Attendance) {
    let defrence = 0
    let att = new Date(attt.Date+" "+attt.Time)
    let attTime = new Date(attt.Date+" "+workTime)
    if (att > attTime && attt.Operation == 1) {
        let date = new Date(attt.Date+" "+attt.Time)
        let date1 = new Date(attt.Date+" "+workTime) 
        defrence = date.getTime() - date1.getTime()
        return defrence
    }
    return defrence
  }

  getLateMinutes (workTime:string,attt:Attendance) : number {
    let minutes = 0
    let millies = this.getLateMillies(workTime,attt)
    let seconds = Math.floor(millies / 1000)
    minutes = Math.floor(seconds / 60 )
    return minutes
  }

  getExitMinutes(e:ExitRequest) {
    let start = new Date(e.Date+" "+e.Time)
    let end = new Date(e.Date+" "+e.BackTime)
    let defrence = end.getTime() - start.getTime()
    let seconds = Math.floor(defrence / 1000)
    let minutes = Math.floor(seconds / 60 )
    return minutes
}

}

class VacationDate {
  Date:Date
  Vacation:Vacation

  constructor(d:Date,v:Vacation) {
    this.Date = d
    this.Vacation = v
  }
}