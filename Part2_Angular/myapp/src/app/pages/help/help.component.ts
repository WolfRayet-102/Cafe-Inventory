import { Component } from '@angular/core';

@Component({
  // Selector used to insert this component in templates
  selector: 'app-help',

  // Standalone component (no module file needed)
  standalone: true,

  // No external imports required for this page
  imports: [],

  // HTML and CSS files for this component
  templateUrl: './help.component.html',
  styleUrl: './help.component.css'
})
export class HelpComponent {
  // Help page logic can be added here if needed
}

