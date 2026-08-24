import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetOneCentreComponent } from './get-one-centre.component';

describe('GetOneCentreComponent', () => {
  let component: GetOneCentreComponent;
  let fixture: ComponentFixture<GetOneCentreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GetOneCentreComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetOneCentreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
