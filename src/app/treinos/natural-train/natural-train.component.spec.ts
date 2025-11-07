import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NaturalTrainComponent } from './natural-train.component';

describe('NaturalTrainComponent', () => {
  let component: NaturalTrainComponent;
  let fixture: ComponentFixture<NaturalTrainComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NaturalTrainComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(NaturalTrainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
