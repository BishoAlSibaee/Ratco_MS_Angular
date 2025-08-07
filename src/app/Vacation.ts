export class Vacation {
    AlternativeID:any
    AlternativeName:any
    Auth1:any
    Auth1Date:any
    Auth1ID:any
    Auth1Note:any
    Auth2:any
    Auth2Date:any
    Auth2ID:any
    Auth2Note:any
    Auth3:any
    Auth3Date:any
    Auth3ID:any
    Auth3Note:any
    Auth4:any
    Auth4Date:any
    Auth4ID:any
    Auth4Note:any
    Auth5:any
    Auth5Date:any
    Auth5ID:any
    Auth5Note:any
    Auth6:any
    Auth6Date:any
    Auth6ID:any
    Auth6Note:any
    Auth7:any
    Auth7Date:any
    Auth7ID:any
    Auth7Note:any
    Auth8:any
    Auth8Date:any
    Auth8ID:any
    Auth8Note:any
    Auth9:any
    Auth9Date:any
    Auth9ID:any
    Auth9Note:any
    Auth10:any
    Auth10Date:any
    Auth10ID:any
    Auth10Note:any
    BackStatus:any
    DirectManager:any
    DirectManagerName:any
    EmpID:any
    EndDate:any
    FName:any
    JobNumber:any
    JobTitle:any
    LName:any
    Location:any
    Notes:any
    SendDate:any
    StartDate:any
    Status:any
    VSalaryStatus:any
    VacationDays:any
    VacationType:any
    id:any

    constructor() {

    }


    public getVacationDays() {
        let days:Date[] = []
        let start = new Date(this.StartDate)
        let end = new Date(this.EndDate)  
        while (end >= start) {
            days.push(start)
            let millies = start.getTime()
            start = new Date(millies+(1000*60*60*24))
        }
        return days
    }

    getDaysOfVacation() {
        let days:Date[] = []
        let start = new Date(this.StartDate)
        let end = new Date(this.EndDate)  
        while (end >= start) {
            days.push(start)
            let millies = start.getTime()
            start = new Date(millies+(1000*60*60*24))
        }
        return days
    }
}