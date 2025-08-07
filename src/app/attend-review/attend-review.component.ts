import { Component } from '@angular/core';
import { EmptyError } from 'rxjs';
import { Employee } from '../Employee';
import { AppComponent } from '../app.component';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AttendWorkDay } from '../AttendWorkDay';
import { SalaryReport } from '../SalaryReport';

@Component({
  selector: 'app-attend-review',
  templateUrl: './attend-review.component.html',
  styleUrls: ['./attend-review.component.css']
})
export class AttendReviewComponent {

  WorkDays:AttendWorkDay[] = []
  Employees:Employee[] = []
  Months:string[] =["01","02","03","04","05","06","07","08","09","10","11","12"]
  Month:string=""
  Years:string[] = ["2024","2025","2026","2027","2028","2029","2030","2031","2032","2033","2034","2035","2036","2037","2038","2039","2040"]
  Year:string=""
  Employee:Employee = new Employee(0,0,"","","","","",0,0,0,0,"","","","","","","","","","","",0,"","","","","",0,0,0,0,0,0,0,0,0,"","","","")
  start=""
  end=""
  Message = ""
  MinutesCounter = 0
  loading = false
  getEmployeesUrl="https://ratco-solutions.com/RatcoManagementSystem/getAllEmps.php"
  getIsSalaryMonthSavedBeforeUrl = "https://ratco-solutions.com/RatcoManagementSystem/NewOptions/getEmployeeSalaryReports.php"
  insertSalaryReportUrl = "https://ratco-solutions.com/RatcoManagementSystem/NewOptions/InsertEmployeeSalaryReports.php"

  Absence = 0
  AbsenceDeduct = 0
  Vacation = 0
  Late = 0
  LateMinutes = 0
  LateMinutesRemain = 0
  LateHours = 0
  Attend = 0
  WeekEnd = 0
  MinutesDeduct = 0
  HoursDeduct = 0
  LateDeduct = 0
  AdvancePaymentDeduct = 0
  CustodyDeduct = 0
  TotalDeduct = 0
  SalaryAfterDeduct = 0
  resultVisible = false
  resultVisibleOld = false
  Notes = ""
  AttendOld=0
  VacationOld=0
  AbsenceOld=0
  LateOld=0
  LateHoursOld=0
  AbsenceDeductOld=0
  LateDeductOld=0
  AdvancePaymentDeductOld=0
  CustodyDeductOld=0
  SalaryReport:SalaryReport = new SalaryReport(0,"","",0,0,"",0,0,0,0,0,"")


  constructor(
    public client: HttpClient,
  ) {
    this.getEmployees()
    this.getIsSalaryMonthSavedBefore()
  }

  onChange($event:Event) {
    this.clear()
    this.WorkDays = []
    this.resultVisible = false
    this.resultVisibleOld = false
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

  clear() {
    this.Message = ""
    this.SalaryAfterDeduct = 0
    this.AdvancePaymentDeduct = 0
    this.CustodyDeduct = 0
    this.LateDeduct = 0 
    this.AbsenceDeduct = 0
    this.TotalDeduct = 0
  }

  public getIsLate(wd:AttendWorkDay):string {
    if (wd.Late > 0) {
        return "Yes"
    }
    else {
        return ""
    }
  }

  getLateMinutes(wd:AttendWorkDay) {
    if (wd.LateMinutes > 0) {
      return wd.LateMinutes
    }
    return ""
  }

  setLateStatusColor(wd:number) {
    if (wd == 1) {
      return "red"
    }
    else {
      return "black"
    }
  }

  public getIsAbsence(wd:AttendWorkDay) {
      if (wd.Absence > 0) {
          return "Yes"
      }
      return ""
  }

  setAbsenceStatusColor(wd:number) {
    if (wd == 1) {
      return "red"
    }
    else {
      return "black"
    }
  }

  public getIsExcused(wd:AttendWorkDay) {
      if (wd.Excused == 1) {
          return "تبرير"
      }
      else if (wd.Excused == 2) {
          return "لا يوجد تبرير"
      }
      else {
        return ""
      }
  }

  public getIsAccepted(wd:AttendWorkDay) {
      if (wd.ManagerApprove == 0) {
          return ""
      }
      else if (wd.ManagerApprove == 1) {
        return "موافق"
      }
      else if (wd.ManagerApprove == 2) {
          return "مرفوض"
      }
      else {
        return ""
      }
  }

  public getIsVacation(wd:AttendWorkDay) {
      if (wd.Vacation > 0) {
          return "Yes"
      }
      return ""
  }

  setStatusColor(wd:number) {
    if (wd == 1) {
      return "green"
    }
    else if (wd == 2) {
      return "red"
    }
    else {
      return "black"
    }
  }

  getResult(wd:AttendWorkDay) {
    if (wd.Vacation > 0) {
      return "اجازة"
    }
    else if (wd.WeekDay == "Friday") {
      return "اجازة نهاية الاسبوع"
    }
    else if (wd.Absence > 0) {
      if (wd.Excused == 1) {
        if (wd.ManagerApprove == 1) {
          return "حضور"
        }
        else {
          return "غياب"
        }
      }
      else {
        return "غياب"
      }
    }
    else if (wd.Late > 0) {
      if (wd.Excused == 1) {
        if (wd.ManagerApprove == 1) {
          return "حضور"
        }
        else {
          return "تاخير "+wd.LateMinutes
        }
      }
      else {
        return "تاخير "+wd.LateMinutes
      }
    }
    else if (wd.AttendTime == "00:00:00") {
      return ""
    }
    else {
      return "حضور"
    }
  }

  setTheResults() {
    this.Absence = 0
    this.Vacation = 0
    this.Late = 0
    this.LateMinutes = 0
    this.LateHours = 0
    this.Attend = 0
    this.WeekEnd = 0

    for (let i=0 ; i < this.WorkDays.length;i++) {
      let wd = this.WorkDays[i]
      if (wd.Vacation > 0) {
        this.Vacation++
      }
      else if (wd.WeekDay == "Friday") {
        this.WeekEnd++
      }
      else if (wd.Absence > 0) {
        if (wd.Excused == 1) {
          if (wd.ManagerApprove != 1) {
            this.Absence++
          }
        }
        else {
          this.Absence++
        }
      }
      else if (wd.Late > 0) {
        console.log(wd.LateMinutes)
        if (wd.Excused == 1) {
          if (wd.ManagerApprove != 1) {
            this.Late++
            this.LateMinutes = +this.LateMinutes + +wd.LateMinutes
          }
        }
        else {
          this.Late++
            this.LateMinutes = +this.LateMinutes + +wd.LateMinutes
        }
        console.log(this.LateMinutes)
      }
      else {
        if (wd.AttendTime != "00:00:00") {
          this.Attend++
        }
      }
    }
    this.LateHours = Math.trunc(this.LateMinutes / 60)
    this.LateMinutesRemain = this.LateMinutes % 60
    let daySalary = this.Employee.Salary / this.daysInThisMonth()
    this.AbsenceDeduct = Math.trunc(daySalary * this.Absence)
    let hourSalary = daySalary / 8
    let minuteSalary = hourSalary / 60
    this.MinutesDeduct = Math.trunc(minuteSalary * this.LateMinutesRemain)
    this.HoursDeduct = Math.trunc(hourSalary * this.LateHours)
    this.LateDeduct =  this.MinutesDeduct + this.HoursDeduct  
    this.TotalDeduct = this.AbsenceDeduct + this.LateDeduct + this.AdvancePaymentDeduct + this.CustodyDeduct
    this.SalaryAfterDeduct = this.Employee.Salary - this.TotalDeduct
  }

  getAttendances() {
    if (this.Employee.id == 0) {
      this.Message = "يرجى اختيار الموظف"
      return
    }
    if (this.Month == null || this.Month == "") {
      this.Message = "يرجى اختيار الشهر"
      return
    }
    if (this.Year == null || this.Year == "") {
      this.Message = "يرجى اختيار السنة"
      return
    }    this.resultVisible = false
    this.WorkDays = []
    this.loading = true
    let url = AppComponent.MainUrlNew + "getUserWorkDaysManager.php"
    let params = new FormData()
    params.append("id", this.Employee.id.toString())
    params.append("month", this.Month)
    params.append("year", this.Year)
    this.client.post<AttendWorkDay[]>(url,params).subscribe({next:async (result)=>{
      this.loading = false
      this.WorkDays = result
      this.setTheResults()
      let s = await this.getIsSalaryMonthSavedBefore()
      if (s == "0") {
        console.log(this.WorkDays[0].EmployeeApprove +" "+this.WorkDays[0].ManagerApprove)
        this.resultVisibleOld = false
        if (this.WorkDays[0].EmployeeApprove == 0 ) {
          this.Message = "لم يقم الموظف بمراجعة الدوام بعد .."
          this.resultVisible = false
        }
        else if (this.WorkDays[0].Status == 0) {
          this.Message = "لم يقم مدير الموظف بمراجعة الدوام بعد .."
          this.resultVisible = false
        }
        else {
          this.resultVisible = true
        }
      }
      else {
        this.Message = "تم اصدار كشف الراتب للموظف لهذا الشهر مسبقاً.. لايمكن التعديل"
        let x = JSON.stringify(s)
        let y = JSON.parse(x)
        this.SalaryReport.Absence = y.Absence
        this.SalaryReport.AbsencePenalty = y.AbsencePenalty
        this.SalaryReport.AdvancePenalty = y.AdvancePenalty
        this.SalaryReport.CustodyPenalty = y.CustodyPenalty
        this.SalaryReport.ID_User = y.ID_User
        this.SalaryReport.Late = y.Late
        this.SalaryReport.LatePenalty = y.LatePenalty
        this.SalaryReport.Month = y.Month
        this.SalaryReport.Notes = y.Notes
        this.SalaryReport.SalaryAfterPenalty = y.SalaryAfterPenalty
        this.SalaryReport.Total = y.Total
        this.SalaryReport.Year = this.Year
        this.resultVisible = false
        this.resultVisibleOld = true
      }
    },error:(error)=>{
      this.loading = false
      console.log(error)
    }})
  }

  daysInThisMonth() {
    var now = new Date(this.Year+"-"+this.Month+"-01")
    return new Date(now.getFullYear(), now.getMonth()+1, 0).getDate()
  }

  async getIsSalaryMonthSavedBefore() {
    let params = new FormData()
    params.append("ID_User", this.Employee.id.toString())
    params.append("Month", this.Month)
    params.append("Year", this.Year)
    let result = await this.client.post<string>(this.getIsSalaryMonthSavedBeforeUrl, params).toPromise()
    return result
  }

  saveSalaryReport() {
    let params = new FormData()
    params.append("ID_User", this.Employee.id.toString())
    params.append("Month", this.Month)
    params.append("Year", this.Year)
    params.append("Absence", this.Absence.toString())
    params.append("AbsencePenalty", this.AbsenceDeduct.toString())
    params.append("Late", this.LateHours+":"+this.LateMinutesRemain)
    params.append("LatePenalty", this.LateDeduct.toString())
    params.append("AdvancePenalty", this.AdvancePaymentDeduct.toString())
    params.append("CustodyPenalty", this.CustodyDeduct.toString())
    params.append("Total", this.TotalDeduct.toString())
    params.append("SalaryAfterPenalty", this.SalaryAfterDeduct.toString())
    params.append("Notes", this.Notes)
    this.client.post(this.insertSalaryReportUrl,params).subscribe({next:(result)=>{
      console.log(result)
      if (result == "1") {
        this.SalaryReport.Absence = this.Absence
        this.SalaryReport.AbsencePenalty = this.AbsenceDeduct
        this.SalaryReport.AdvancePenalty = this.AdvancePaymentDeduct
        this.SalaryReport.CustodyPenalty = this.CustodyDeduct
        this.SalaryReport.ID_User = this.Employee.id
        this.SalaryReport.Late = this.LateHours+":"+this.LateMinutesRemain
        this.SalaryReport.LatePenalty = this.LateDeduct
        this.SalaryReport.Month = this.Month
        this.SalaryReport.Notes = this.Notes
        this.SalaryReport.SalaryAfterPenalty = this.SalaryAfterDeduct
        this.SalaryReport.Total = this.TotalDeduct
        this.SalaryReport.Year = this.Year
        this.resultVisible = false
        this.resultVisibleOld = true
        this.sendNotification()
      }
      else {
        this.Message = "لم يتم الحفظ"
      }
    },error:(error)=>{
      console.log(error)
      this.Message = error
    }})
  }

  setDeductTotal() {
    this.TotalDeduct = +this.AdvancePaymentDeduct + +this.CustodyDeduct + +this.LateDeduct + +this.AbsenceDeduct
    return +this.AdvancePaymentDeduct + +this.CustodyDeduct + +this.LateDeduct + +this.AbsenceDeduct
  }

  setSalaryAfterDeduct() {
    this.SalaryAfterDeduct = this.Employee.Salary - (+this.AdvancePaymentDeduct + +this.CustodyDeduct + +this.LateDeduct + +this.AbsenceDeduct)
    return this.Employee.Salary - (+this.AdvancePaymentDeduct + +this.CustodyDeduct + +this.LateDeduct + +this.AbsenceDeduct)
  }

  sendNotification() {
    let url = "https://fcm.googleapis.com/fcm/send"
    let serverKey = "AAAANacBb74:APA91bHRas6269tP9BLt2_qghgMf_UuiQPQfrP5KZscRwNX1MgsqdwF_rLlAcAKO2Bs-ZPaYWQE4c-TlFXgP7E4UnOEkzmIzLevwlYCuhusz4knqvZCxWfQ0AzfRM37eL6-V10l42QRh"
    let headers: HttpHeaders = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'key='+serverKey
    });
    let options = { headers: headers };
    let data = {'to':this.Employee.Token,'data':{'title':"تقرير راتب شهر "+this.Month,'message':"تم اصدار راتب شهر"+this.Month,'JobNumber':this.Employee.JobNumber,'order':'salaryReport'}}
    this.client.post(url,data, options).subscribe({next:(result)=>{
      console.log(result)
    },error:(error)=>{
      console.log(error)
    }})
  }

}
