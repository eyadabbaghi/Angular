import { Component, OnInit } from '@angular/core';
// Importez les classes nécessaires et le module pour les formulaires réactifs
import { FormGroup, FormControl, ReactiveFormsModule, Validators } from '@angular/forms'; 
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-form',
  standalone: true,
  // 💡 Ajouter ReactiveFormsModule aux imports
  imports: [CommonModule, ReactiveFormsModule], 
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.css']
})
export class FormComponent implements OnInit {

  // 💡 Initialiser le FormGroup pour résoudre l'erreur
  suggestionForm: FormGroup = new FormGroup({
    nom: new FormControl('', Validators.required), 
    // Assurez-vous d'ajouter ici tous les autres contrôles (description, catégorie, etc.)
  });

  constructor() { }
  ngOnInit(): void { }

  onSubmit(): void {
    if (this.suggestionForm.valid) {
      console.log('Formulaire soumis:', this.suggestionForm.value);
    } else {
      console.error('Formulaire invalide!');
    }
  }
}