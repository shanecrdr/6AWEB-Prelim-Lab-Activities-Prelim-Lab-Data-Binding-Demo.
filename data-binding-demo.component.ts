import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding-demo',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './data-binding-demo.component.html',
  styleUrls: ['./data-binding-demo.component.css']
})
export class DataBindingDemoComponent {
  // Interpolation
  title = 'My First Angular App';
  description = 'This is a demo of data binding';

  
  imageUrl = 'src/assets/logo.png'; 
  w = 150;
  h = 150;
  altText = 'Angular Logo';

  // Style Binding
  textColor = 'blue';

  // Class Binding
  isHighlighted = true;

  // Event Binding
  count = 0;
  increment() { this.count++; }
  decrement() { this.count--; }

  // Two-Way Binding
  yourName = '';
}
