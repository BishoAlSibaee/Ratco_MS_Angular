import { Attendance } from "./Attendance"
import { ExitRequest } from "./ExitRequest"
import { AppComponent } from "./app.component"

export class WorkDay {
    Date:Date
    DateText:string
    TimeText:string
    WeekEnd:boolean = false
    Absence:boolean = false
    Vacation:boolean = false
    Exit:boolean = false
    Late:boolean = false
    LateMinutes:number = 0
    LateHouers:number = 0
    LateMillies:number = 0
    ExitMinutes:number = 0
    Attendance:Attendance
    TotalLateMinutes:number = 0
    VacationText:string = ""
    Exitstart:string = ""
    ExitEnd:string = ""

    constructor
    (
        Date:Date,
    ) 
    {
        this.Date=Date
        this.DateText = this.Date.getFullYear()+"-"+(this.Date.getMonth()+1)+"-"+this.Date.getDate()
        this.TimeText = this.Date.getHours()+":"+this.Date.getMinutes()+":"+this.Date.getSeconds()
        this.Attendance = new Attendance(0,0,0,"","","",2,0,0)
    }

    isAttendanced(atts:Attendance[]) {
        for (let att of atts) {
            let d = this.Date.getFullYear()+"-"+(this.Date.getMonth()+1)+"-"+this.Date.getDate()
            if (AppComponent.compareDate(d, att.Date) && att.Operation == 1) {
                console.log(d+" "+att.Date)
                return true
            }
        }
        return false
    }

    getAttendance(atts:Attendance[]) {
        let a = new Attendance(0,0,0,"","","",0,0,0)
        for (let att of atts) {
            let d = this.Date.getFullYear()+"-"+(this.Date.getMonth()+1)+"-"+this.Date.getDate()
            if (AppComponent.compareDate(d, att.Date) && att.Operation == 1) {
                a = att
            }
        }
        this.Attendance = a
        return a
    }

    isHasExit(exits:ExitRequest[]) {
        for (let e of exits) {
            let d = this.Date.getFullYear()+"-"+(this.Date.getMonth()+1)+"-"+this.Date.getDate()
            if (AppComponent.compareDate(d, e.Date)) {
              return true
            }
          }
          return false
    }

    getExit(exits:ExitRequest[]) {
        let a = new ExitRequest()
        for (let att of exits) {
            let d = this.Date.getFullYear()+"-"+(this.Date.getMonth()+1)+"-"+this.Date.getDate()
            if (AppComponent.compareDate(d, att.Date)) {
                a = att
            }
        }
        return a
    }

}