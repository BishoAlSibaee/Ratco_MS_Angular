export class AttendWorkDay {
    EmpID:number
    Date:String
    AttendTime:String
    Vacation:number
    Absence:number
    Late:number
    LateMinutes:number
    ExitOrder:number
    WeekDay:string
    Result:string
    Excused:number
    Excuse:string
    EmployeeApprove:number
    ManagerReview:string
    ManagerApprove:number
    Status:number


    constructor(EmpID:number,Date:String,AttendTime:String,Vacation:number,Absence:number,Late:number,LateMinutes:number,ExitOrder:number,WeekDay:string,Result:string,Excused:number,Excuse:string,EmployeeApprove:number,ManagerReview:string,ManagerApprove:number,Status:number) {
        this.Absence = Absence
        this.AttendTime = AttendTime
        this.Date = Date
        this.EmpID = EmpID
        this.EmployeeApprove = EmployeeApprove
        this.Excuse = Excuse
        this.Excused = Excused
        this.ExitOrder = ExitOrder
        this.Late = Late
        this.LateMinutes = LateMinutes
        this.ManagerApprove = ManagerApprove
        this.ManagerReview = ManagerReview
        this.Result = Result
        this.Status = Status
        this.Vacation = Vacation
        this.WeekDay = WeekDay
    }

    public getIsLate():string {
        if (this.Late > 0) {
            return "Yes"
        }
        else {
            return "No"
        }
    }

    public getIsAbsence() {
        if (this.Absence > 0) {
            return "Yes"
        }
        return "No"
    }

    public getIsExcused() {
        if (this.Excused > 0) {
            return "Yes"
        }
        return "No"
    }

    public getIsAccepted() {
        if (this.ManagerApprove > 0) {
            return "Yes"
        }
        return "No"
    }

    public getIsVacation() {
        if (this.Vacation > 0) {
            return "Yes"
        }
        return "No"
    }
}