import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { InventoryService } from '../services/inventory.service';
import { CafeItem } from '../../models/cafe-item';

@Component({
  // Selector for using this component in templates
  selector: 'app-search',

  // Standalone component with its own imports
  standalone: true,
  imports: [CommonModule, FormsModule],

  // External HTML and CSS files
  templateUrl: './search.component.html',
  styleUrl: './search.component.css',
})
export class SearchComponent {
  // List of category options to display in the dropdown
  categories = ['All', 'Hot Food', 'Sweets', 'Beverage', 'Others'];

  // User-entered search text
  nameTerm = '';

  // Selected category filter
  selectedCategory = 'All';

  // Checkbox for filtering only popular items
  popularOnly = false;

  // Filtered results to display in the table
  results: CafeItem[] = [];

  constructor(private inv: InventoryService) {
    // Apply initial filters on load (shows all items)
    this.applyFilters();
  }

  // Applies all filters (name, category, popular)
  applyFilters() {
    let items = this.inv.getAll();

    // Filter by name (case-insensitive)
    if (this.nameTerm.trim()) {
      const term = this.nameTerm.trim().toLowerCase();
      items = items.filter((i) =>
        i.name.toLowerCase().includes(term)
      );
    }

    // Filter by category
    if (this.selectedCategory !== 'All') {
      items = items.filter((i) => i.category === this.selectedCategory);
    }

    // Filter popular items only
    if (this.popularOnly) {
      items = items.filter((i) => i.popular);
    }

    this.results = items;
  }

  // Reset all filters back to default
  clearFilters() {
    this.nameTerm = '';
    this.selectedCategory = 'All';
    this.popularOnly = false;
    this.applyFilters();
  }
}
