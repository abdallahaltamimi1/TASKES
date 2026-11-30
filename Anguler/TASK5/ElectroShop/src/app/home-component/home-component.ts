import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home-component',
  standalone: false,
  styleUrl: './home-component.css',
  templateUrl: './home-component.html',
})
export class HomeComponent {

  constructor(private router: Router) {}

  GoToProduct() {
    this.router.navigate(['/products']);
  }
 GoToCategory() {
    this.router.navigate(['/categories']);
  }


}
