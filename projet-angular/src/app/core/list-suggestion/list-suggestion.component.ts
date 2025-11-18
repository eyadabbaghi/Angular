import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Pour *ngFor, *ngIf, pipe date
import { FormsModule } from '@angular/forms'; // Pour [(ngModel)] de la recherche
import { Suggestion } from '../../models/suggestion'; // N'oubliez pas de créer/remplir ce fichier

@Component({
  selector: 'app-list-suggestion',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './list-suggestion.component.html',
  styleUrls: ['./list-suggestion.component.css']
})
export class ListSuggestionComponent implements OnInit {

  // Étape 5: Liste statique
  suggestions: Suggestion[] = [
    { id: 1, title: 'Organiser une journée team building', description: 'Suggestion pour organiser une journée de team building pour renforcer les liens entre les membres de l\'équipe.', category: 'Événements', date: new Date('2025-01-20'), status: 'acceptée', likes: 12, isFavorite: false },
    { id: 2, title: 'Améliorer le système de réservation', description: 'Proposition pour améliorer la gestion des réservations en ligne avec un système de confirmation automatique.', category: 'Technologie', date: new Date('2025-01-15'), status: 'refusée', likes: 0, isFavorite: false },
    { id: 3, title: 'Créer un système de récompenses', description: 'Mise en place d\'un programme de récompenses pour motiver les employés et reconnaître leurs efforts.', category: 'Ressources Humaines', date: new Date('2025-01-25'), status: 'refusée', likes: 5, isFavorite: false },
    { id: 4, title: 'Moderniser l\'interface utilisateur', description: 'Refonte complète de l\'interface utilisateur pour une meilleure expérience utilisateur.', category: 'Technologie', date: new Date('2025-01-30'), status: 'en_attente', likes: 8, isFavorite: false },
    { id: 5, title: 'Formation à la sécurité informatique', description: 'Organisation d\'une formation sur les bonnes pratiques de sécurité informatique pour tous les employés.', category: 'Formation', date: new Date('2025-02-05'), status: 'acceptée', likes: 20, isFavorite: true }
  ];

  filteredSuggestions: Suggestion[] = this.suggestions;
  searchQuery: string = '';
  selectedCategory: string = '';

  constructor() { }
  ngOnInit(): void { }

  // Étape 7: Incrémenter les likes
  likeSuggestion(suggestion: Suggestion): void {
    suggestion.likes++;
  }

  // Étape 7: Ajouter/Retirer des favoris
  toggleFavorite(suggestion: Suggestion): void {
    suggestion.isFavorite = !suggestion.isFavorite;
  }

  // Étape 8: Filtrage par titre et catégorie
  filterSuggestions(): void {
    let results = this.suggestions;
    if (this.searchQuery) {
      const query = this.searchQuery.toLowerCase();
      results = results.filter(s => s.title.toLowerCase().includes(query));
    }
    if (this.selectedCategory) {
      results = results.filter(s => s.category === this.selectedCategory);
    }
    this.filteredSuggestions = results;
  }

  getCategories(): string[] {
    return [...new Set(this.suggestions.map(s => s.category))].sort();
  }
}