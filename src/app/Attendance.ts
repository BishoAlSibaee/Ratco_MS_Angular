export class Attendance {
    id 
    EmpID
    JobNumber
    Name
    Date
    Time
    Operation
    LA
    LO

    constructor(id:number,EmpID:number,JobNumber:number,Name:string,Date:string,Time:string,Operation:number,LA:number,LO:number) {
        this.id = id
        this.EmpID = EmpID
        this.JobNumber = JobNumber
        this.Name = Name
        this.Date = Date
        this.Time = Time
        this.Operation = Operation
        this.LA = LA
        this.LO = LO
    }

    public isLate(workTime:string) {
        let att = new Date(this.Date+" "+this.Time)
        let attTime = new Date(this.Date+" "+workTime)
        if (att > attTime && this.Operation == 1) {
            return true
        }
        return false
    }

    getLateMillies(workTime:string) {
        let defrence = 0
        let att = new Date(this.Date+" "+this.Time)
        let attTime = new Date(this.Date+" "+workTime)
        if (att > attTime && this.Operation == 1) {
            let date = new Date(this.Date+" "+this.Time)
            let date1 = new Date(this.Date+" "+workTime) 
            defrence = date.getTime() - date1.getTime()
            return defrence
        }
        return defrence
    }

    getLateMinutes (workTime:string) : number {
        let minutes = 0
        let millies = this.getLateMillies(workTime)
        let seconds = Math.floor(millies / 1000)
        minutes = Math.floor(seconds / 60 )
        return minutes
    }
}