import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  // Root selector used in index.html
  selector: 'app-root',

  // Standalone component (no module file needed)
  standalone: true,

  // Router directives required for navigation and active links
  imports: [RouterOutlet, RouterLink, RouterLinkActive],

  // External HTML and CSS files for this component
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  // Application title 
  title = 'myapp';
}

