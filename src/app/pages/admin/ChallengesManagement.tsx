import { useState } from 'react';
import { PlusCircle, Edit, Trash2, CheckCircle } from 'lucide-react';
import { challenges } from '../../data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';

const challengeTypeColors = {
  daily: 'bg-yellow-100 text-yellow-700',
  weekly: 'bg-blue-100 text-blue-700',
  monthly: 'bg-purple-100 text-purple-700',
  special: 'bg-green-100 text-green-700',
};

export function ChallengesManagement() {
  const [selectedType, setSelectedType] = useState<'all' | 'daily' | 'weekly' | 'monthly' | 'special'>('all');

  const filteredChallenges = challenges.filter(challenge => {
    return selectedType === 'all' || challenge.type === selectedType;
  });

  const types: ('all' | 'daily' | 'weekly' | 'monthly' | 'special')[] = ['all', 'daily', 'weekly', 'monthly', 'special'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <CardTitle className="flex items-center gap-2">
              🏆 Gestion des Défis
            </CardTitle>
            <Button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
              <PlusCircle className="w-4 h-4 mr-2" />
              Créer un défi
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Filters */}
      <Card className="border-0 shadow-lg">
        <CardContent className="p-6">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {types.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-4 py-2 rounded-lg whitespace-nowrap font-medium transition-all ${
                  selectedType === type
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {type === 'all' ? 'Tous' : 
                 type === 'daily' ? 'Quotidiens' :
                 type === 'weekly' ? 'Hebdomadaires' :
                 type === 'monthly' ? 'Mensuels' :
                 'Spéciaux'}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Challenges List */}
      <div className="space-y-4">
        {filteredChallenges.map((challenge) => {
          const progressPercentage = (challenge.progress / challenge.target) * 100;
          
          return (
            <Card key={challenge.id} className={`border-0 shadow-lg ${
              challenge.completed ? 'bg-green-50' : ''
            }`}>
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                  {/* Challenge Info */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className={challengeTypeColors[challenge.type]}>
                            {challenge.type === 'daily' ? 'Quotidien' :
                             challenge.type === 'weekly' ? 'Hebdomadaire' :
                             challenge.type === 'monthly' ? 'Mensuel' :
                             'Spécial'}
                          </Badge>
                          {challenge.completed && (
                            <Badge className="bg-green-500 text-white border-0">
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Complété
                            </Badge>
                          )}
                        </div>
                        <h3 className="text-xl font-bold mb-1">{challenge.title}</h3>
                        <p className="text-gray-600">{challenge.description}</p>
                      </div>
                      <div className="text-right ml-4">
                        <div className="bg-gradient-to-r from-yellow-400 to-amber-500 text-white rounded-full px-4 py-2 font-bold shadow-md">
                          +{challenge.points}
                        </div>
                        <p className="text-xs text-gray-500 mt-1">points</p>
                      </div>
                    </div>

                    {!challenge.completed && (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-600">Progression globale</span>
                          <span className="font-bold text-purple-600">
                            {challenge.progress} / {challenge.target}
                          </span>
                        </div>
                        <Progress value={progressPercentage} className="h-2" />
                        <p className="text-xs text-gray-500">
                          Expire le {new Date(challenge.deadline).toLocaleDateString('fr-FR')}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex lg:flex-col gap-2">
                    <Button variant="outline" size="sm" className="flex-1 lg:w-32">
                      <Edit className="w-4 h-4 mr-1" />
                      Modifier
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="flex-1 lg:w-32 text-red-600 hover:text-red-700 hover:bg-red-50"
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      Supprimer
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Results Count */}
      <div className="text-center">
        <p className="text-sm text-gray-600">
          Affichage de {filteredChallenges.length} défi(s)
        </p>
      </div>
    </div>
  );
}
