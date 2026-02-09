import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CotrolComponent } from './cotrol.component';

describe('CotrolComponent', () => {
  let component: CotrolComponent;
  let fixture: ComponentFixture<CotrolComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CotrolComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CotrolComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
