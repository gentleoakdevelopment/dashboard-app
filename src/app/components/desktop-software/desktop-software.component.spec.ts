import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { DesktopSoftwareComponent } from './desktop-software.component';

describe('DesktopSoftwareComponent', () => {
  let component: DesktopSoftwareComponent;
  let fixture: ComponentFixture<DesktopSoftwareComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ DesktopSoftwareComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DesktopSoftwareComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
