import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContenthubpageComponent } from './contenthubpage.component';

describe('ContenthubpageComponent', () => {
  let component: ContenthubpageComponent;
  let fixture: ComponentFixture<ContenthubpageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContenthubpageComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContenthubpageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
