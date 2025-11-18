import { Routes } from '@angular/router';
// Correction du chemin : 'listSuggestion.component' au lieu de 'list-suggestion.component'
// Vérifiez que le nom de fichier est 'list-suggestion.component.ts' ou 'listSuggestion.component.ts'

// Basé sur votre arborescence, le chemin doit être :
import { ListSuggestionComponent } from './core/list-suggestion/list-suggestion.component'; 
import { FormComponent } from './form/form.component';

export const routes: Routes = [
  // ... (votre configuration de routes reste correcte)
  { path: '', redirectTo: '/suggestions', pathMatch: 'full' },
  { path: 'suggestions', component: ListSuggestionComponent },
  { path: 'formulaire', component: FormComponent },
  { path: '**', redirectTo: '/suggestions' }
];