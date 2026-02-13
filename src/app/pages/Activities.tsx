import { useState } from 'react';
import { Search, Calendar, Users, MapPin, Clock, Award, Filter, Plus } from 'lucide-react';
import { 
  filterActivitiesByCategory, 
  filterActivitiesByDifficulty, 
  searchActivities 
} from '../utils/recommendations';
import { Activity, ActivityCategory } from '../types';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { useData } from '../context/DataContext';

const categoryIcons: Record<ActivityCategory, string> = {
  sport: '⚽',
  culture: '🎭',
  cuisine: '🍳',
  jeux: '🎮',
  social: '🤝',
  créatif: '🎨',
  apprentissage: '📚',
};

const categoryColors: Record<ActivityCategory, string> = {
  sport: 'from-green-400 to-emerald-500',
  culture: 'from-purple-400 to-violet-500',
  cuisine: 'from-orange-400 to-red-500',
  jeux: 'from-blue-400 to-cyan-500',
  social: 'from-pink-400 to-rose-500',
  créatif: 'from-yellow-400 to-amber-500',
  apprentissage: 'from-indigo-400 to-blue-500',
};

const difficultyLabels = {
  easy: { label: 'Facile', color: 'bg-green-100 text-green-700' },
  medium: { label: 'Moyen', color: 'bg-yellow-100 text-yellow-700' },
  hard: { label: 'Difficile', color: 'bg-red-100 text-red-700' },
};

export function Activities() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ActivityCategory | 'all'>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'easy' | 'medium' | 'hard' | 'all'>('all');
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);

  const { activities } = useData();

  // Filter to show only approved activities
  let filteredActivities = activities.filter(a => a.status === 'approved');
  filteredActivities = searchActivities(filteredActivities, searchTerm);
  filteredActivities = filterActivitiesByCategory(filteredActivities, selectedCategory);
  filteredActivities = filterActivitiesByDifficulty(filteredActivities, selectedDifficulty);

  const categories: (ActivityCategory | 'all')[] = ['all', 'sport', 'culture', 'cuisine', 'jeux', 'social', 'créatif', 'apprentissage'];

  return (
    <div className="space-y-6 pb-20 sm:pb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Activités Communautaires</h1>
          <p className="text-gray-600">Découvrez et rejoignez les activités de votre co-living</p>
        </div>
        <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white">
          <Plus className="w-4 h-4 mr-2" />
          Créer une activité
        </Button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <Input
          type="text"
          placeholder="Rechercher une activité, un organisateur, un tag..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-12 py-6 text-lg border-2 focus:border-purple-400"
        />
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all ${
              selectedCategory === category
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg scale-105'
                : 'bg-white text-gray-700 border border-gray-200 hover:border-purple-300'
            }`}
          >
            {category !== 'all' && <span className="text-lg">{categoryIcons[category]}</span>}
            <span className="font-medium">
              {category === 'all' ? 'Toutes' : category.charAt(0).toUpperCase() + category.slice(1)}
            </span>
          </button>
        ))}
      </div>

      {/* Difficulty Filter */}
      <div className="flex items-center gap-3">
        <Filter className="w-5 h-5 text-gray-500" />
        <div className="flex gap-2">
          <button
            onClick={() => setSelectedDifficulty('all')}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              selectedDifficulty === 'all'
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Toutes
          </button>
          {(['easy', 'medium', 'hard'] as const).map((difficulty) => (
            <button
              key={difficulty}
              onClick={() => setSelectedDifficulty(difficulty)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedDifficulty === difficulty
                  ? difficultyLabels[difficulty].color + ' border-2 border-current'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {difficultyLabels[difficulty].label}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <p className="text-gray-600">
        <span className="font-bold text-purple-600">{filteredActivities.length}</span> activité(s) trouvée(s)
      </p>

      {/* Activities Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredActivities.map((activity) => (
          <Card
            key={activity.id}
            className="border-0 shadow-lg hover:shadow-xl transition-all cursor-pointer group overflow-hidden"
            onClick={() => setSelectedActivity(activity)}
          >
            <div className="relative">
              <img
                src={activity.imageUrl}
                alt={activity.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className={`absolute top-3 left-3 px-3 py-1 rounded-full bg-gradient-to-r ${categoryColors[activity.category]} text-white text-sm font-bold shadow-lg`}>
                {categoryIcons[activity.category]} {activity.category}
              </div>
              <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full font-bold text-purple-600 shadow-lg">
                +{activity.points} pts
              </div>
              <Badge className={`absolute bottom-3 left-3 ${difficultyLabels[activity.difficulty].color} border-0`}>
                {difficultyLabels[activity.difficulty].label}
              </Badge>
            </div>
            <CardContent className="p-5">
              <h3 className="font-bold text-lg mb-2 group-hover:text-purple-600 transition-colors">
                {activity.title}
              </h3>
              <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                {activity.description}
              </p>
              
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-purple-500" />
                  <span>
                    {new Date(activity.date).toLocaleDateString('fr-FR', { 
                      weekday: 'long', 
                      day: 'numeric', 
                      month: 'long' 
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-purple-500" />
                  <span>{activity.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-purple-500" />
                  <span>{activity.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-purple-500" />
                  <span>
                    {activity.participants}/{activity.maxParticipants} participants
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="text-xs text-gray-500">Organisé par</p>
                <p className="font-medium text-sm">{activity.organizer}</p>
              </div>

              <div className="mt-4 flex flex-wrap gap-1">
                {activity.tags.map((tag, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    #{tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Activity Detail Modal */}
      {selectedActivity && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedActivity(null)}
        >
          <Card
            className="max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <img
                src={selectedActivity.imageUrl}
                alt={selectedActivity.title}
                className="w-full h-64 object-cover"
              />
              <button
                onClick={() => setSelectedActivity(null)}
                className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-gray-100 transition-colors"
              >
                ✕
              </button>
            </div>
            <CardContent className="p-6 space-y-4">
              <div>
                <div className="flex items-start justify-between mb-2">
                  <h2 className="text-2xl font-bold">{selectedActivity.title}</h2>
                  <Badge className="bg-gradient-to-r from-yellow-400 to-amber-500 text-white border-0 text-lg px-3 py-1">
                    +{selectedActivity.points} pts
                  </Badge>
                </div>
                <Badge className={`${difficultyLabels[selectedActivity.difficulty].color} border-0`}>
                  {difficultyLabels[selectedActivity.difficulty].label}
                </Badge>
              </div>

              <p className="text-gray-700">{selectedActivity.description}</p>

              <div className="grid sm:grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Date</p>
                    <p className="font-medium">
                      {new Date(selectedActivity.date).toLocaleDateString('fr-FR', { 
                        weekday: 'long', 
                        day: 'numeric', 
                        month: 'long' 
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <Clock className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Heure</p>
                    <p className="font-medium">{selectedActivity.time}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Lieu</p>
                    <p className="font-medium">{selectedActivity.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <Users className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Participants</p>
                    <p className="font-medium">
                      {selectedActivity.participants}/{selectedActivity.maxParticipants}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-xl">
                <p className="text-sm text-gray-600 mb-1">Organisé par</p>
                <p className="font-bold text-lg">{selectedActivity.organizer}</p>
              </div>

              <div>
                <p className="text-sm text-gray-600 mb-2">Tags</p>
                <div className="flex flex-wrap gap-2">
                  {selectedActivity.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary">
                      #{tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-6 text-lg">
                Participer à cette activité
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}