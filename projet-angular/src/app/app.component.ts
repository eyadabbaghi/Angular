import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
// Importez vos composants générés
import { HeaderComponent } from './core/header/header.component'; 
import { FooterComponent } from './core/footer/footer.component';
// Importez ListSuggestionComponent si vous voulez qu'il soit directement accessible
// import { ListSuggestionComponent } from './core/listSuggestion/list-suggestion.component'; 

@Component({
  selector: 'app-root',
  standalone: true,
  // Ajoutez les classes des composants de structure au tableau imports
  imports: [RouterOutlet, RouterLink, HeaderComponent, FooterComponent], 
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'projet-angular';
}