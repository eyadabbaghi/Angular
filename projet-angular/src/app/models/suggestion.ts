export interface Suggestion {
  id: number;
  title: string;
  description: string;
  category: string;
  date: Date; // Utilisé comme objet Date pour les données statiques
  status: 'acceptée' | 'refusée' | 'en_attente';
  likes: number;
  isFavorite: boolean;
}