export class Employee {
    id
    JobNumber
    User
    FirstName
    LastName
    Department
    JobTitle
    DirectManager
    DepartmentManager
    WorkLocationLa
    WorkLocationLo
    Mobile
    Email
    Pic
    IDNumber
    IDExpireDate
    BirthDate
    Nationality
    PassportNumber
    PassportWxpireDate
    ContractNumber
    ContractStartDate
    ContractDuration
    ContractExpireDate
    InsuranceExpireDate
    Bank
    BankAccount
    BankIban
    IDsWarningNotifications
    PASSPORTsWarningNotification
    CONTRACTsWarningNotification
    Salary
    VacationDays
    SickDays
    EmergencyDays
    VacationStatus
    VacationAlternative
    JoinDate
    AttendanceTime
    LeaveTime
    Token

    constructor
    (
        id:number,
    JobNumber:number,
    User:string,
    FirstName:string,
    LastName:string,
    Department:string,
    JobTitle:string,
    DirectManager:number,
    DepartmentManager:number,
    WorkLocationLa:number,
    WorkLocationLo:number,
    Mobile:string,
    Email:string,
    Pic:string,
    IDNumber:string,
    IDExpireDate:string,
    BirthDate:string,
    Nationality:string,
    PassportNumber:string,
    PassportWxpireDate:string,
    ContractNumber:string,
    ContractStartDate:string,
    ContractDuration:number,
    ContractExpireDate:string,
    InsuranceExpireDate:string,
    Bank:string,
    BankAccount:string,
    BankIban:string,
    IDsWarningNotifications:number,
    PASSPORTsWarningNotification:number,
    CONTRACTsWarningNotification:number,
    Salary:number,
    VacationDays:number,
    SickDays:number,
    EmergencyDays:number,
    VacationStatus:number,
    VacationAlternative:number,
    JoinDate:string,
    AttendanceTime:string,
    LeaveTime:string,
    Token:string,
    ) {
        this.id = id
        this.JobNumber = JobNumber
        this.User = User
        this.FirstName = FirstName
        this.LastName = LastName
        this.Department = Department
        this.JobTitle = JobTitle
        this.DirectManager = DirectManager
        this.DepartmentManager = DepartmentManager
        this.WorkLocationLa = WorkLocationLa
        this.WorkLocationLo = WorkLocationLo
        this.Mobile = Mobile
        this.Email = Email
        this.Pic = Pic
        this.IDNumber = IDNumber
        this.IDExpireDate = IDExpireDate
        this.BirthDate = BirthDate
        this.Nationality = Nationality
        this.PassportNumber = PassportNumber
        this.PassportWxpireDate = PassportWxpireDate
        this.ContractNumber = ContractNumber
        this.ContractStartDate = ContractStartDate
        this.ContractDuration = ContractDuration
        this.ContractExpireDate = ContractExpireDate
        this.InsuranceExpireDate = InsuranceExpireDate
        this.Bank = Bank
        this.BankAccount = BankAccount
        this.BankIban = BankIban
        this.IDsWarningNotifications = IDsWarningNotifications
        this.PASSPORTsWarningNotification = PASSPORTsWarningNotification
        this.CONTRACTsWarningNotification = CONTRACTsWarningNotification
        this.Salary = Salary
        this.VacationDays = VacationDays
        this.SickDays = SickDays
        this.EmergencyDays = EmergencyDays
        this.VacationStatus = VacationStatus
        this.VacationAlternative = VacationAlternative
        this.JoinDate = JoinDate
        this.AttendanceTime = AttendanceTime
        this.LeaveTime = LeaveTime
        this.Token = Token
    }
}