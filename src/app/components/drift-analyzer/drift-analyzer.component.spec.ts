import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DriftAnalyzerComponent } from './drift-analyzer.component';

describe('DriftAnalyzerComponent', () => {
  let component: DriftAnalyzerComponent;
  let fixture: ComponentFixture<DriftAnalyzerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DriftAnalyzerComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DriftAnalyzerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
