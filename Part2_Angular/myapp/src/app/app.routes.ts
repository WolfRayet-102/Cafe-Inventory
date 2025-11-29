import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ManageItemsComponent } from './pages/manage-items/manage-items.component';
import { SearchComponent } from './pages/search/search.component';
import { PrivacySecurityComponent } from './pages/privacy-security/privacy-security.component';
import { HelpComponent } from './pages/help/help.component';

// Application route definitions
export const routes: Routes = [
  // Default home page
  { path: '', component: HomeComponent },

  // Page for adding and managing inventory items
  { path: 'manage', component: ManageItemsComponent },

  // Page for searching and filtering items
  { path: 'search', component: SearchComponent },

  // Privacy and security information page
  { path: 'privacy-security', component: PrivacySecurityComponent },

  // General help and instructions page
  { path: 'help', component: HelpComponent },

  // Fallback: redirect any unknown route back to home
  { path: '**', redirectTo: '' }
];
