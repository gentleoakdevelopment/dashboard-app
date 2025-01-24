import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { WatchAppsComponent } from './watch-apps.component';

describe('WatchAppsComponent', () => {
  let component: WatchAppsComponent;
  let fixture: ComponentFixture<WatchAppsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ WatchAppsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(WatchAppsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
