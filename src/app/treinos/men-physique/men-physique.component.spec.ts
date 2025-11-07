import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenPhysiqueComponent } from './men-physique.component';

describe('MenPhysiqueComponent', () => {
  let component: MenPhysiqueComponent;
  let fixture: ComponentFixture<MenPhysiqueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MenPhysiqueComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(MenPhysiqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
