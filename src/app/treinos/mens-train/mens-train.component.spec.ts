import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MensTrainComponent } from './mens-train.component';

describe('MensTrainComponent', () => {
  let component: MensTrainComponent;
  let fixture: ComponentFixture<MensTrainComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MensTrainComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MensTrainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
