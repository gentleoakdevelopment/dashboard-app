import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { TabletAppsComponent } from './tablet-apps.component';

describe('TabletAppsComponent', () => {
  let component: TabletAppsComponent;
  let fixture: ComponentFixture<TabletAppsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TabletAppsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TabletAppsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
