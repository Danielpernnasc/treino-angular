import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NaturalPhysiqueComponent } from './natural-physique.component';

describe('NaturalPhysiqueComponent', () => {
  let component: NaturalPhysiqueComponent;
  let fixture: ComponentFixture<NaturalPhysiqueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NaturalPhysiqueComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(NaturalPhysiqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
