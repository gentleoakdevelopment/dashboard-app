import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { ApiEndpointsAndDocsComponent } from './api-endpoints-and-docs.component';

describe('ApiEndpointsAndDocsComponent', () => {
  let component: ApiEndpointsAndDocsComponent;
  let fixture: ComponentFixture<ApiEndpointsAndDocsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ApiEndpointsAndDocsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ApiEndpointsAndDocsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
