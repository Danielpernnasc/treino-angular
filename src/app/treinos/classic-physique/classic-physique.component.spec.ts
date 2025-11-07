import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ClassicPhysiqueComponent } from './classic-physique.component';

describe('ClassicPhysiqueComponent', () => {
  let component: ClassicPhysiqueComponent;
  let fixture: ComponentFixture<ClassicPhysiqueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClassicPhysiqueComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ClassicPhysiqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
