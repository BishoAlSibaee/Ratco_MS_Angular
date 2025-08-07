import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MainPageComponent } from './main-page/main-page.component';
import { RouterModule } from '@angular/router';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from '@angular/material/input';
import { NgxPrintModule } from 'ngx-print';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import { LoginComponent } from './login/login.component';
import {MatIconModule} from '@angular/material/icon';
import { HeaderComponent } from './header/header.component';
import {MAT_DIALOG_DATA, MAT_DIALOG_DEFAULT_OPTIONS, MatDialogModule} from '@angular/material/dialog';
import { MessageDialogComponent } from './message-dialog/message-dialog.component';
import { AttendReviewComponent } from './attend-review/attend-review.component';
import {MatButtonModule} from '@angular/material/button';
import { DashboardComponent } from './dashboard/dashboard.component';
import { UpdateAttendTimeSalaryDialogComponent } from './update-attend-time-salary-dialog/update-attend-time-salary-dialog.component';
import { ModifySalaryAttendLeaveComponent } from './modify-salary-attend-leave/modify-salary-attend-leave.component';

@NgModule({
  declarations: [
    AppComponent,
    MainPageComponent,
    LoginComponent,
    HeaderComponent,
    MessageDialogComponent,
    AttendReviewComponent,
    DashboardComponent,
    UpdateAttendTimeSalaryDialogComponent,
    ModifySalaryAttendLeaveComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    MatSelectModule,
    FormsModule,
    BrowserAnimationsModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatFormFieldModule,
    MatInputModule,
    NgxPrintModule,
    MatProgressSpinnerModule,
    MatIconModule,
    MatDialogModule,
    MatButtonModule,
    RouterModule.forRoot([{ path: '', redirectTo: '/login', pathMatch: 'full' },{ path: 'mainPage', component: MainPageComponent },{ path: 'login', component: LoginComponent },{path:'newAttend',component:AttendReviewComponent}
  ,{path:'dashboard',component:DashboardComponent},{path:'employees',component:ModifySalaryAttendLeaveComponent}]),
  ],
  providers: [UpdateAttendTimeSalaryDialogComponent,{ provide: MAT_DIALOG_DATA, useValue: {} },{ provide: MAT_DIALOG_DEFAULT_OPTIONS, useValue: { hasBackdrop: false } }],
  bootstrap: [AppComponent]
})
export class AppModule { }
