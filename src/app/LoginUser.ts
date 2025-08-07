export class LoginUser {
    id
    Email
    FirstName
    LastName
    Mobile
    Pic
    User

    constructor(id:Number,email:string,first:string,last:string,mobile:string,pic:string,user:string) {
        this.id=id
        this.Email = email
        this.FirstName = first
        this.LastName = last
        this.Mobile = mobile
        this.Pic = pic
        this.User = user
    }
}