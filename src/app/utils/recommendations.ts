import { Activity, User, ActivityCategory } from '../types';

/**
 * Algorithme de recommandation d'activités basé sur le profil utilisateur
 * Utilise un système de scoring pour personnaliser les suggestions
 */
export function getRecommendedActivities(
  activities: Activity[],
  user: User,
  userHistory: { activityId: string; category: ActivityCategory }[] = []
): Activity[] {
  const scoredActivities = activities.map(activity => ({
    activity,
    score: calculateActivityScore(activity, user, userHistory),
  }));

  // Tri par score décroissant
  scoredActivities.sort((a, b) => b.score - a.score);

  // Retourne les 5 meilleures recommandations
  return scoredActivities.slice(0, 5).map(item => item.activity);
}

/**
 * Calcule le score de pertinence d'une activité pour un utilisateur
 */
function calculateActivityScore(
  activity: Activity,
  user: User,
  userHistory: { activityId: string; category: ActivityCategory }[]
): number {
  let score = 0;

  // Facteur 1: Catégories préférées (basé sur l'historique)
  const categoryFrequency = getCategoryFrequency(userHistory);
  const categoryScore = categoryFrequency[activity.category] || 0;
  score += categoryScore * 30; // Poids: 30%

  // Facteur 2: Niveau de difficulté adapté au niveau utilisateur
  const difficultyScore = calculateDifficultyMatch(activity.difficulty, user.level);
  score += difficultyScore * 20; // Poids: 20%

  // Facteur 3: Points potentiels (encourage la progression)
  const pointsScore = (activity.points / 100) * 10;
  score += pointsScore; // Poids: 10%

  // Facteur 4: Disponibilité (places restantes)
  const availabilityScore = calculateAvailability(activity);
  score += availabilityScore * 15; // Poids: 15%

  // Facteur 5: Diversité (encourage à essayer de nouvelles catégories)
  const diversityScore = calculateDiversityBonus(activity.category, userHistory);
  score += diversityScore * 15; // Poids: 15%

  // Facteur 6: Popularité (nombre de participants)
  const popularityScore = (activity.participants / activity.maxParticipants) * 10;
  score += popularityScore; // Poids: 10%

  return score;
}

/**
 * Calcule la fréquence d'apparition de chaque catégorie dans l'historique
 */
function getCategoryFrequency(
  history: { activityId: string; category: ActivityCategory }[]
): Record<string, number> {
  const frequency: Record<string, number> = {};
  
  history.forEach(item => {
    frequency[item.category] = (frequency[item.category] || 0) + 1;
  });

  // Normalisation (0-1)
  const maxFreq = Math.max(...Object.values(frequency), 1);
  Object.keys(frequency).forEach(key => {
    frequency[key] = frequency[key] / maxFreq;
  });

  return frequency;
}

/**
 * Évalue si la difficulté correspond au niveau de l'utilisateur
 */
function calculateDifficultyMatch(
  difficulty: 'easy' | 'medium' | 'hard',
  userLevel: number
): number {
  const difficultyMap = {
    easy: { min: 1, max: 5, optimal: 3 },
    medium: { min: 4, max: 10, optimal: 7 },
    hard: { min: 8, max: 15, optimal: 12 },
  };

  const range = difficultyMap[difficulty];
  
  if (userLevel >= range.min && userLevel <= range.max) {
    // Dans la plage, calcule la proximité avec le niveau optimal
    const distance = Math.abs(userLevel - range.optimal);
    return Math.max(0, 10 - distance);
  }
  
  return 0;
}

/**
 * Calcule le score de disponibilité basé sur les places restantes
 */
function calculateAvailability(activity: Activity): number {
  const placesLeft = activity.maxParticipants - activity.participants;
  const ratio = placesLeft / activity.maxParticipants;
  
  // Pénalise les activités presque pleines ou presque vides
  if (ratio < 0.2) return 3; // Presque plein
  if (ratio > 0.8) return 5; // Presque vide
  return 10; // Bon équilibre
}

/**
 * Bonus pour encourager la diversité des activités
 */
function calculateDiversityBonus(
  category: ActivityCategory,
  history: { activityId: string; category: ActivityCategory }[]
): number {
  const recentCategories = history.slice(-5).map(h => h.category);
  
  // Si la catégorie n'a pas été explorée récemment, bonus
  if (!recentCategories.includes(category)) {
    return 10;
  }
  
  return 0;
}

/**
 * Filtre les activités par catégorie
 */
export function filterActivitiesByCategory(
  activities: Activity[],
  category: ActivityCategory | 'all'
): Activity[] {
  if (category === 'all') return activities;
  return activities.filter(activity => activity.category === category);
}

/**
 * Filtre les activités par difficulté
 */
export function filterActivitiesByDifficulty(
  activities: Activity[],
  difficulty: 'easy' | 'medium' | 'hard' | 'all'
): Activity[] {
  if (difficulty === 'all') return activities;
  return activities.filter(activity => activity.difficulty === difficulty);
}

/**
 * Recherche d'activités par texte
 */
export function searchActivities(
  activities: Activity[],
  searchTerm: string
): Activity[] {
  const term = searchTerm.toLowerCase().trim();
  
  if (!term) return activities;
  
  return activities.filter(activity => 
    activity.title.toLowerCase().includes(term) ||
    activity.description.toLowerCase().includes(term) ||
    activity.tags.some(tag => tag.toLowerCase().includes(term)) ||
    activity.organizer.toLowerCase().includes(term)
  );
}
