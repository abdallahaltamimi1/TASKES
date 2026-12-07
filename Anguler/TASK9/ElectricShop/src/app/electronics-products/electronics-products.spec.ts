import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ElectronicsProducts } from './electronics-products';

describe('ElectronicsProducts', () => {
  let component: ElectronicsProducts;
  let fixture: ComponentFixture<ElectronicsProducts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ElectronicsProducts],
    }).compileComponents();

    fixture = TestBed.createComponent(ElectronicsProducts);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
