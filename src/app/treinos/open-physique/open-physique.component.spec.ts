import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OpenPhysiqueComponent } from './open-physique.component';

describe('OpenPhysiqueComponent', () => {
  let component: OpenPhysiqueComponent;
  let fixture: ComponentFixture<OpenPhysiqueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OpenPhysiqueComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(OpenPhysiqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
