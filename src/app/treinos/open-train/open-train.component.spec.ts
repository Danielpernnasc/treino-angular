import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OpenTrainComponent } from './open-train.component';

describe('OpenTrainComponent', () => {
  let component: OpenTrainComponent;
  let fixture: ComponentFixture<OpenTrainComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OpenTrainComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(OpenTrainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
