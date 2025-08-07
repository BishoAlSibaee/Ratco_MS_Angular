export class SalaryReport {
    ID_User:number
    Month:string
    Year:string
    Absence:number
    AbsencePenalty:number
    Late:string
    LatePenalty:number
    AdvancePenalty:number
    CustodyPenalty:number
    Total:number
    SalaryAfterPenalty:number
    Notes:string


    constructor(ID_User:number,Month:string,Year:string,Absence:number,AbsencePenalty:number,Late:string,LatePenalty:number,AdvancePenalty:number,CustodyPenalty:number,Total:number,SalaryAfterPenalty:number,Notes:string) {
        this.Absence = Absence
        this.AbsencePenalty = AbsencePenalty
        this.AdvancePenalty = AdvancePenalty
        this.CustodyPenalty = CustodyPenalty
        this.ID_User = ID_User
        this.Late = Late
        this.LatePenalty = LatePenalty
        this.Month = Month
        this.Notes = Notes
        this.SalaryAfterPenalty = SalaryAfterPenalty
        this.Total = Total
        this.Year = Year
    }
}