import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifySalaryAttendLeaveComponent } from './modify-salary-attend-leave.component';

describe('ModifySalaryAttendLeaveComponent', () => {
  let component: ModifySalaryAttendLeaveComponent;
  let fixture: ComponentFixture<ModifySalaryAttendLeaveComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ModifySalaryAttendLeaveComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModifySalaryAttendLeaveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
