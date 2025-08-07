import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateAttendTimeSalaryDialogComponent } from './update-attend-time-salary-dialog.component';

describe('UpdateAttendTimeSalaryDialogComponent', () => {
  let component: UpdateAttendTimeSalaryDialogComponent;
  let fixture: ComponentFixture<UpdateAttendTimeSalaryDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UpdateAttendTimeSalaryDialogComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateAttendTimeSalaryDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
