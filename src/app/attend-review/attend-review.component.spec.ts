import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AttendReviewComponent } from './attend-review.component';

describe('AttendReviewComponent', () => {
  let component: AttendReviewComponent;
  let fixture: ComponentFixture<AttendReviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AttendReviewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AttendReviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
