import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClassicTrainComponent } from './classic-train.component';

describe('ClassicTrainComponent', () => {
  let component: ClassicTrainComponent;
  let fixture: ComponentFixture<ClassicTrainComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClassicTrainComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ClassicTrainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
