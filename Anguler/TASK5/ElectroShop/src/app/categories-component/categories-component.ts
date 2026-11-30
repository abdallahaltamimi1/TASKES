import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-categories-component',
  standalone: false,
  templateUrl: './categories-component.html',
  styleUrl: './categories-component.css'
})
export class CategoriesComponent {

  categories = signal<string[]>([]);
  isLoading = signal(true);

  ngOnInit() {
    setTimeout(() => {
      this.categories.set(['Electronics', 'Accessories']);
      this.isLoading.set(false);
    }, 2000);
  }

}