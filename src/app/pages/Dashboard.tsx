import { useState } from 'react';
import { Link } from 'react-router';
import { TrendingUp, Calendar, Trophy, Users, Sparkles, ArrowRight } from 'lucide-react';
import { currentUser, activities, challenges, leaderboard } from '../data/mockData';
import { getRecommendedActivities } from '../utils/recommendations';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { Badge } from '../components/ui/badge';

export function Dashboard() {
  // Simule l'historique utilisateur pour les recommandations
  const userHistory = [
    { activityId: '1', category: 'sport' as const },
    { activityId: '3', category: 'cuisine' as const },
    { activityId: '2', category: 'jeux' as const },
  ];

  const recommendedActivities = getRecommendedActivities(activities, currentUser, userHistory);
  const activeChallenges = challenges.filter(c => !c.completed).slice(0, 3);
  const topUsers = leaderboard.slice(0, 3);

  const stats = [
    {
      label: 'Points ce mois',
      value: '850',
      change: '+15%',
      icon: Trophy,
      color: 'from-yellow-400 to-amber-500',
    },
    {
      label: 'Activités participées',
      value: '12',
      change: '+3',
      icon: Calendar,
      color: 'from-blue-400 to-cyan-500',
    },
    {
      label: 'Défis complétés',
      value: '8',
      change: '+2',
      icon: TrendingUp,
      color: 'from-green-400 to-emerald-500',
    },
    {
      label: 'Connexions',
      value: '24',
      change: '+5',
      icon: Users,
      color: 'from-purple-400 to-pink-500',
    },
  ];

  return (
    <div className="space-y-8 pb-20 sm:pb-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-3xl p-8 text-white shadow-xl">
        <div className="flex items-center gap-3 mb-4">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="w-16 h-16 rounded-full border-4 border-white/30"
          />
          <div>
            <h2 className="text-3xl font-bold">Bonjour, {currentUser.name.split(' ')[0]} ! 👋</h2>
            <p className="text-white/80">Prêt(e) à vivre de nouvelles aventures aujourd'hui ?</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <Badge variant="secondary" className="text-xs bg-green-100 text-green-700 border-0">
                    {stat.change}
                  </Badge>
                </div>
                <p className="text-2xl font-bold mb-1">{stat.value}</p>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recommended Activities */}
      <Card className="border-0 shadow-xl">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-purple-500" />
              <CardTitle>Activités Recommandées pour Vous</CardTitle>
            </div>
            <Link 
              to="/activities" 
              className="text-purple-600 hover:text-purple-700 text-sm font-medium flex items-center gap-1"
            >
              Voir tout
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recommendedActivities.slice(0, 3).map((activity) => (
              <div
                key={activity.id}
                className="group bg-gradient-to-br from-white to-gray-50 rounded-xl p-4 border border-gray-200 hover:border-purple-300 hover:shadow-lg transition-all cursor-pointer"
              >
                <div className="relative mb-3 overflow-hidden rounded-lg">
                  <img
                    src={activity.imageUrl}
                    alt={activity.title}
                    className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-bold text-purple-600">
                    +{activity.points} pts
                  </div>
                </div>
                <h3 className="font-bold mb-2 group-hover:text-purple-600 transition-colors">
                  {activity.title}
                </h3>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {activity.description}
                </p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(activity.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    {activity.participants}/{activity.maxParticipants}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Active Challenges & Leaderboard */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Active Challenges */}
        <Card className="border-0 shadow-xl">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Trophy className="w-6 h-6 text-yellow-500" />
                <CardTitle>Défis en Cours</CardTitle>
              </div>
              <Link 
                to="/challenges" 
                className="text-purple-600 hover:text-purple-700 text-sm font-medium flex items-center gap-1"
              >
                Voir tout
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {activeChallenges.map((challenge) => (
              <div
                key={challenge.id}
                className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-4 border border-gray-200"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-bold mb-1">{challenge.title}</h3>
                    <p className="text-sm text-gray-600 mb-3">{challenge.description}</p>
                  </div>
                  <Badge className="bg-gradient-to-r from-yellow-400 to-amber-500 text-white border-0">
                    +{challenge.points}
                  </Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <span>Progression</span>
                    <span className="font-bold">
                      {challenge.progress}/{challenge.target}
                    </span>
                  </div>
                  <Progress value={(challenge.progress / challenge.target) * 100} className="h-2" />
                  <p className="text-xs text-gray-500">
                    Expire le {new Date(challenge.deadline).toLocaleDateString('fr-FR')}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Mini Leaderboard */}
        <Card className="border-0 shadow-xl">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-blue-500" />
                <CardTitle>Top Communauté</CardTitle>
              </div>
              <Link 
                to="/leaderboard" 
                className="text-purple-600 hover:text-purple-700 text-sm font-medium flex items-center gap-1"
              >
                Classement
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {topUsers.map((entry) => (
              <div
                key={entry.user.id}
                className={`flex items-center gap-4 p-4 rounded-xl ${
                  entry.user.id === currentUser.id
                    ? 'bg-gradient-to-r from-purple-100 to-pink-100 border-2 border-purple-300'
                    : 'bg-gradient-to-br from-white to-gray-50 border border-gray-200'
                }`}
              >
                <div className="relative">
                  <span className={`absolute -top-2 -left-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    entry.rank === 1 ? 'bg-yellow-400 text-yellow-900' :
                    entry.rank === 2 ? 'bg-gray-300 text-gray-700' :
                    'bg-amber-600 text-white'
                  }`}>
                    {entry.rank}
                  </span>
                  <img
                    src={entry.user.avatar}
                    alt={entry.user.name}
                    className="w-12 h-12 rounded-full border-2 border-white"
                  />
                </div>
                <div className="flex-1">
                  <p className="font-bold">{entry.user.name}</p>
                  <p className="text-sm text-gray-600">Niveau {entry.user.level}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg">{entry.points}</p>
                  <p className="text-xs text-gray-500">points</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
