import { Component } from '@angular/core';

@Component({
  // Selector used for placing this component in templates
  selector: 'app-home',

  // Standalone component (no module file required)
  standalone: true,

  // This component does not depend on external imports
  imports: [],

  // Linked HTML and CSS files for the home page layout
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  // Add home page logic here if needed in the future
}
