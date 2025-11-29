import { Injectable } from '@angular/core';
import { CafeItem } from '../../models/cafe-item';

@Injectable({
  providedIn: 'root' // Service available throughout the app
})
export class InventoryService {
  // Local in-memory list of all café items
  private items: CafeItem[] = [];

  // Return all items (as a copy, not the original array)
  getAll(): CafeItem[] {
    return [...this.items];
  }

  // Return only items marked as popular
  getPopular(): CafeItem[] {
    return this.items.filter(i => i.popular);
  }

  // Search items by name (case-insensitive partial match)
  searchByName(name: string): CafeItem[] {
    const term = name.trim().toLowerCase();
    if (!term) return [];
    return this.items.filter(i => i.name.toLowerCase().indexOf(term) !== -1);
  }

  // Add a new item (requires unique itemId)
  add(item: CafeItem): { ok: boolean; error?: string } {
    const exists = this.items.some(
      i => i.itemId.toLowerCase() === item.itemId.toLowerCase()
    );

    if (exists) {
      return { ok: false, error: 'Item ID must be unique.' };
    }

    this.items.push(item);
    return { ok: true };
  }

  // Find index of an item by exact name match
  findIndexByName(name: string): number {
    const term = name.trim().toLowerCase();
    if (!term) return -1;

    for (let i = 0; i < this.items.length; i++) {
      if (this.items[i].name.toLowerCase() === term) {
        return i;
      }
    }
    return -1;
  }

  // Update item details using its name as the identifier
  updateByName(name: string, updated: CafeItem): { ok: boolean; error?: string } {
    const index = this.findIndexByName(name);
    if (index === -1) {
      return { ok: false, error: `No item found with name "${name}".` };
    }

    // Ensure updated itemId does not conflict with another existing item
    for (let i = 0; i < this.items.length; i++) {
      if (
        i !== index &&
        this.items[i].itemId.toLowerCase() === updated.itemId.toLowerCase()
      ) {
        return {
          ok: false,
          error: 'Another item already uses this Item ID.'
        };
      }
    }

    this.items[index] = updated;
    return { ok: true };
  }

  // Delete an item by name
  deleteByName(name: string): { ok: boolean; error?: string } {
    const index = this.findIndexByName(name);
    if (index === -1) {
      return { ok: false, error: `No item found with name "${name}".` };
    }

    this.items.splice(index, 1);
    return { ok: true };
  }
}
