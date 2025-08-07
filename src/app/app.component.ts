import { Component } from '@angular/core';
import { Employee } from './Employee';
import { LoginUser } from './LoginUser';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'RATCO_MS';

  public static Employees:Employee[]=[]
  public static USER :Employee
  public static MainUrlNew:String = "https://ratco-solutions.com/RatcoManagementSystem/NewOptions/"
  public static MainUrl:String = "https://ratco-solutions.com/RatcoManagementSystem/"

  public static compareDate(date1:string,date2:string) {
    let d1 = new Date(date1)
    let d2 = new Date(date2)
    let dd1 = d1.getFullYear()+"-"+(d1.getMonth()+1)+"-"+d1.getDate()
    let dd2 = d2.getFullYear()+"-"+(d2.getMonth()+1)+"-"+d2.getDate()
    if (dd1 == dd2) {
      return true
    }
    return false
  }
}
