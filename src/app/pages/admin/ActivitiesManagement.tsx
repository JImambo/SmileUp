import { useState } from 'react';
import { Search, PlusCircle, Calendar, Users, MapPin, Edit, Trash2, Eye } from 'lucide-react';
import { activities } from '../../data/mockData';
import { ActivityCategory } from '../../types';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';

const categoryColors: Record<ActivityCategory, string> = {
  sport: 'bg-green-100 text-green-700',
  culture: 'bg-purple-100 text-purple-700',
  cuisine: 'bg-orange-100 text-orange-700',
  jeux: 'bg-blue-100 text-blue-700',
  social: 'bg-pink-100 text-pink-700',
  créatif: 'bg-yellow-100 text-yellow-700',
  apprentissage: 'bg-indigo-100 text-indigo-700',
};

export function ActivitiesManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ActivityCategory | 'all'>('all');

  const filteredActivities = activities.filter(activity => {
    const matchesSearch = activity.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || activity.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories: (ActivityCategory | 'all')[] = ['all', 'sport', 'culture', 'cuisine', 'jeux', 'social', 'créatif', 'apprentissage'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-6 h-6 text-purple-600" />
              Gestion des Activités
            </CardTitle>
            <Button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
              <PlusCircle className="w-4 h-4 mr-2" />
              Créer une activité
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Filters */}
      <Card className="border-0 shadow-lg">
        <CardContent className="p-6">
          <div className="space-y-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Rechercher une activité..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Category Filter */}
            <div className="flex gap-2 overflow-x-auto pb-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-lg whitespace-nowrap font-medium transition-all ${
                    selectedCategory === category
                      ? 'bg-purple-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category === 'all' ? 'Toutes' : category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Activities Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredActivities.map((activity) => (
          <Card key={activity.id} className="border-0 shadow-lg hover:shadow-xl transition-all">
            <div className="relative">
              <img
                src={activity.imageUrl}
                alt={activity.title}
                className="w-full h-40 object-cover rounded-t-lg"
              />
              <Badge className={`absolute top-3 left-3 ${categoryColors[activity.category]} border-0`}>
                {activity.category}
              </Badge>
              <div className="absolute top-3 right-3 bg-white rounded-full px-3 py-1 font-bold text-purple-600 text-sm shadow-lg">
                +{activity.points} pts
              </div>
            </div>
            <CardContent className="p-5">
              <h3 className="font-bold text-lg mb-2">{activity.title}</h3>
              <p className="text-sm text-gray-600 mb-4 line-clamp-2">{activity.description}</p>
              
              <div className="space-y-2 text-sm text-gray-600 mb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(activity.date).toLocaleDateString('fr-FR')}</span>
                  </div>
                  <span>{activity.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span className="truncate">{activity.location}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>{activity.participants}/{activity.maxParticipants}</span>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {activity.difficulty}
                  </Badge>
                </div>
              </div>

              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  <Eye className="w-4 h-4 mr-1" />
                  Voir
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  <Edit className="w-4 h-4 mr-1" />
                  Modifier
                </Button>
                <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Results Count */}
      <div className="text-center">
        <p className="text-sm text-gray-600">
          Affichage de {filteredActivities.length} activité(s)
        </p>
      </div>
    </div>
  );
}
