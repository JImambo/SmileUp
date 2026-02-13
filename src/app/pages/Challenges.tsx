import { useState } from 'react';
import { Trophy, Target, Calendar, TrendingUp, Award, Flame, Star, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Progress } from '../components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { useData } from '../context/DataContext';
import { Challenge } from '../types';

const challengeTypeLabels = {
  daily: { label: 'Quotidien', icon: Flame, color: 'from-yellow-400 to-amber-500' },
  weekly: { label: 'Hebdomadaire', icon: Calendar, color: 'from-blue-400 to-cyan-500' },
  monthly: { label: 'Mensuel', icon: Target, color: 'from-purple-400 to-pink-500' },
  special: { label: 'Spécial', icon: Award, color: 'from-green-400 to-emerald-500' },
};

export function Challenges() {
  const [selectedType, setSelectedType] = useState<'all' | 'daily' | 'weekly' | 'monthly' | 'special'>('all');

  const { challenges } = useData();

  // Filter to show only approved challenges
  const filteredChallenges = challenges.filter(challenge => {
    const matchesType = selectedType === 'all' || challenge.type === selectedType;
    const isApproved = challenge.status === 'approved';
    return matchesType && isApproved;
  });

  const activeChallenges = filteredChallenges.filter(c => !c.completed);
  const completedChallenges = filteredChallenges.filter(c => c.completed);

  const dailyChallenges = activeChallenges.filter(c => c.type === 'daily');
  const weeklyChallenges = activeChallenges.filter(c => c.type === 'weekly');
  const monthlyChallenges = activeChallenges.filter(c => c.type === 'monthly');
  const specialChallenges = activeChallenges.filter(c => c.type === 'special');

  const totalPoints = activeChallenges.reduce((sum, c) => sum + c.points, 0);
  const completionRate = activeChallenges.length > 0
    ? Math.round((activeChallenges.reduce((sum, c) => sum + (c.progress / c.target), 0) / activeChallenges.length) * 100)
    : 0;

  return (
    <div className="space-y-6 pb-20 sm:pb-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-3xl p-8 text-white shadow-xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
            <Trophy className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Défis Communautaires</h1>
            <p className="text-white/80">Relevez des défis et gagnez des récompenses</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <p className="text-white/70 text-sm mb-1">Défis actifs</p>
            <p className="text-3xl font-bold">{activeChallenges.length}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <p className="text-white/70 text-sm mb-1">Points disponibles</p>
            <p className="text-3xl font-bold">{totalPoints}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
            <p className="text-white/70 text-sm mb-1">Progression</p>
            <p className="text-3xl font-bold">{completionRate}%</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={selectedType} onValueChange={(value) => setSelectedType(value as 'all' | 'daily' | 'weekly' | 'monthly' | 'special')}>
        <TabsList className="grid w-full grid-cols-2 bg-white border-2 border-gray-200">
          <TabsTrigger value="all" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white">
            Tous ({activeChallenges.length})
          </TabsTrigger>
          <TabsTrigger value="completed" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white">
            Complétés ({completedChallenges.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-6">
          {/* Daily Challenges */}
          {dailyChallenges.length > 0 && (
            <ChallengeSection 
              title="Défis Quotidiens" 
              icon={Flame} 
              challenges={dailyChallenges} 
              color="from-yellow-400 to-amber-500"
            />
          )}

          {/* Weekly Challenges */}
          {weeklyChallenges.length > 0 && (
            <ChallengeSection 
              title="Défis Hebdomadaires" 
              icon={Calendar} 
              challenges={weeklyChallenges} 
              color="from-blue-400 to-cyan-500"
            />
          )}

          {/* Monthly Challenges */}
          {monthlyChallenges.length > 0 && (
            <ChallengeSection 
              title="Défis Mensuels" 
              icon={Target} 
              challenges={monthlyChallenges} 
              color="from-purple-400 to-pink-500"
            />
          )}

          {/* Special Challenges */}
          {specialChallenges.length > 0 && (
            <ChallengeSection 
              title="Défis Spéciaux" 
              icon={Award} 
              challenges={specialChallenges} 
              color="from-green-400 to-emerald-500"
            />
          )}
        </TabsContent>

        <TabsContent value="completed">
          {completedChallenges.length === 0 ? (
            <Card className="border-0 shadow-lg">
              <CardContent className="p-12 text-center">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Trophy className="w-10 h-10 text-gray-400" />
                </div>
                <h3 className="text-xl font-bold mb-2">Aucun défi complété</h3>
                <p className="text-gray-600">Complétez vos premiers défis pour voir vos accomplissements ici !</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {completedChallenges.map((challenge) => (
                <ChallengeCard key={challenge.id} challenge={challenge} completed />
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

function ChallengeSection({ 
  title, 
  icon: Icon, 
  challenges, 
  color 
}: { 
  title: string; 
  icon: React.ElementType; 
  challenges: Challenge[]; 
  color: string;
}) {
  return (
    <Card className="border-0 shadow-xl">
      <CardHeader>
        <CardTitle className="flex items-center gap-3">
          <div className={`w-10 h-10 bg-gradient-to-r ${color} rounded-xl flex items-center justify-center`}>
            <Icon className="w-6 h-6 text-white" />
          </div>
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        {challenges.map((challenge) => (
          <ChallengeCard key={challenge.id} challenge={challenge} />
        ))}
      </CardContent>
    </Card>
  );
}

function ChallengeCard({ challenge, completed = false }: { challenge: Challenge; completed?: boolean }) {
  const progressPercentage = (challenge.progress / challenge.target) * 100;
  const typeInfo = challengeTypeLabels[challenge.type];
  const TypeIcon = typeInfo.icon;
  
  const daysLeft = Math.ceil(
    (new Date(challenge.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  );

  return (
    <div className={`bg-gradient-to-br from-white to-gray-50 rounded-xl p-5 border-2 transition-all ${
      completed 
        ? 'border-green-300 bg-green-50/50' 
        : progressPercentage >= 80 
          ? 'border-purple-300 shadow-lg' 
          : 'border-gray-200 hover:border-purple-200 hover:shadow-md'
    }`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Badge className={`bg-gradient-to-r ${typeInfo.color} text-white border-0`}>
              <TypeIcon className="w-3 h-3 mr-1" />
              {typeInfo.label}
            </Badge>
            {completed && (
              <Badge className="bg-green-500 text-white border-0">
                ✓ Complété
              </Badge>
            )}
          </div>
          <h3 className="font-bold text-lg mb-1">{challenge.title}</h3>
          <p className="text-sm text-gray-600">{challenge.description}</p>
        </div>
        <div className="ml-4 text-right">
          <div className="bg-gradient-to-r from-yellow-400 to-amber-500 text-white rounded-full px-4 py-2 font-bold shadow-lg">
            +{challenge.points}
          </div>
          <p className="text-xs text-gray-500 mt-1">points</p>
        </div>
      </div>

      {!completed && (
        <>
          <div className="space-y-2 mb-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Progression</span>
              <span className="font-bold text-purple-600">
                {challenge.progress} / {challenge.target}
              </span>
            </div>
            <div className="relative">
              <Progress value={progressPercentage} className="h-3" />
              <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white">
                {Math.round(progressPercentage)}%
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-gray-600">
              <Clock className="w-4 h-4" />
              <span>
                {daysLeft > 0 
                  ? `Expire dans ${daysLeft} jour${daysLeft > 1 ? 's' : ''}`
                  : 'Expire aujourd\'hui'}
              </span>
            </div>
            {progressPercentage >= 100 && (
              <button className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-lg font-medium hover:from-green-600 hover:to-emerald-600 transition-all shadow-md">
                Réclamer la récompense
              </button>
            )}
          </div>
        </>
      )}

      {completed && (
        <div className="bg-green-100 rounded-lg p-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <Trophy className="w-5 h-5 text-white" />
            </div>
            <span className="font-medium text-green-800">Défi terminé !</span>
          </div>
          <span className="text-sm text-green-700">
            Complété le {new Date(challenge.deadline).toLocaleDateString('fr-FR')}
          </span>
        </div>
      )}
    </div>
  );
}