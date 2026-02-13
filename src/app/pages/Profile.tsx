import { useState } from 'react';
import { 
  User, 
  Award, 
  Calendar, 
  MapPin, 
  Mail, 
  Settings, 
  Edit,
  Trophy,
  TrendingUp,
  Target,
  Heart,
  Share2
} from 'lucide-react';
import { currentUser, activities } from '../data/mockData';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

export function Profile() {
  const [isEditing, setIsEditing] = useState(false);

  const userActivities = activities.slice(0, 4); // Simule les activités de l'utilisateur
  const nextLevelPoints = (currentUser.level + 1) * 300;
  const progressToNextLevel = (currentUser.points % 300) / 3;

  const stats = [
    { label: 'Activités', value: '32', icon: Calendar, color: 'from-blue-400 to-cyan-500' },
    { label: 'Badges', value: currentUser.badges.length, icon: Award, color: 'from-purple-400 to-pink-500' },
    { label: 'Connexions', value: '24', icon: Heart, color: 'from-red-400 to-pink-500' },
    { label: 'Défis', value: '18', icon: Trophy, color: 'from-yellow-400 to-amber-500' },
  ];

  return (
    <div className="space-y-6 pb-20 sm:pb-8">
      {/* Profile Header */}
      <Card className="border-0 shadow-xl overflow-hidden">
        {/* Cover Photo */}
        <div className="h-32 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600" />
        
        <CardContent className="relative px-6 pb-6">
          {/* Profile Picture */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between -mt-16 mb-6">
            <div className="flex flex-col sm:flex-row sm:items-end gap-4">
              <div className="relative">
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-32 h-32 rounded-full border-8 border-white shadow-xl"
                />
                <button className="absolute bottom-2 right-2 w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center text-white shadow-lg hover:bg-purple-700 transition-colors">
                  <Edit className="w-5 h-5" />
                </button>
              </div>
              <div className="mb-2">
                <h1 className="text-3xl font-bold mb-1">{currentUser.name}</h1>
                <div className="flex flex-wrap items-center gap-3 text-gray-600">
                  <span className="flex items-center gap-1">
                    <TrendingUp className="w-4 h-4" />
                    Niveau {currentUser.level}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    Membre depuis {new Date(currentUser.joinedDate).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex gap-2 mt-4 sm:mt-0">
              <Button variant="outline" className="flex items-center gap-2">
                <Share2 className="w-4 h-4" />
                Partager
              </Button>
              <Button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white flex items-center gap-2">
                <Settings className="w-4 h-4" />
                Paramètres
              </Button>
            </div>
          </div>

          {/* Bio */}
          {currentUser.bio && (
            <div className="mb-6 p-4 bg-gray-50 rounded-xl">
              <p className="text-gray-700">{currentUser.bio}</p>
            </div>
          )}

          {/* Points & Level Progress */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-6 text-white mb-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-white/80 mb-1">Points Totaux</p>
                <p className="text-4xl font-bold">{currentUser.points}</p>
              </div>
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <Trophy className="w-8 h-8" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span>Progression vers Niveau {currentUser.level + 1}</span>
                <span className="font-bold">{Math.round(progressToNextLevel)}%</span>
              </div>
              <Progress value={progressToNextLevel} className="h-3 bg-white/20" />
              <p className="text-xs text-white/70">
                Encore {nextLevelPoints - currentUser.points} points pour passer au niveau supérieur !
              </p>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-4 border border-gray-200 text-center"
                >
                  <div className={`w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-r ${stat.color} flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-2xl font-bold mb-1">{stat.value}</p>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Tabs Section */}
      <Tabs defaultValue="badges" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3 bg-white border-2 border-gray-200">
          <TabsTrigger 
            value="badges" 
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white"
          >
            Badges
          </TabsTrigger>
          <TabsTrigger 
            value="activities" 
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white"
          >
            Activités
          </TabsTrigger>
          <TabsTrigger 
            value="stats" 
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white"
          >
            Statistiques
          </TabsTrigger>
        </TabsList>

        {/* Badges Tab */}
        <TabsContent value="badges">
          <Card className="border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="w-6 h-6 text-purple-600" />
                Mes Badges ({currentUser.badges.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {currentUser.badges.map((badge) => (
                  <div
                    key={badge.id}
                    className="bg-gradient-to-br from-white to-gray-50 rounded-xl p-6 border-2 border-purple-200 hover:border-purple-400 transition-all hover:shadow-lg cursor-pointer text-center"
                  >
                    <div className="text-6xl mb-3">{badge.icon}</div>
                    <h3 className="font-bold text-lg mb-2">{badge.name}</h3>
                    <p className="text-sm text-gray-600 mb-3">{badge.description}</p>
                    <Badge variant="secondary" className="text-xs">
                      Obtenu le {new Date(badge.earnedDate).toLocaleDateString('fr-FR')}
                    </Badge>
                  </div>
                ))}
                
                {/* Locked Badges */}
                {[1, 2, 3].map((i) => (
                  <div
                    key={`locked-${i}`}
                    className="bg-gray-100 rounded-xl p-6 border-2 border-dashed border-gray-300 text-center opacity-60"
                  >
                    <div className="text-6xl mb-3 grayscale">🔒</div>
                    <h3 className="font-bold text-lg mb-2 text-gray-500">Badge Mystère</h3>
                    <p className="text-sm text-gray-500">Continuez à participer pour débloquer</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Activities Tab */}
        <TabsContent value="activities">
          <Card className="border-0 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-6 h-6 text-blue-600" />
                Activités Récentes
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {userActivities.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center gap-4 p-4 bg-gradient-to-br from-white to-gray-50 rounded-xl border border-gray-200 hover:border-purple-300 transition-all cursor-pointer"
                >
                  <img
                    src={activity.imageUrl}
                    alt={activity.title}
                    className="w-20 h-20 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-bold mb-1">{activity.title}</h3>
                    <p className="text-sm text-gray-600 mb-2 line-clamp-1">{activity.description}</p>
                    <div className="flex items-center gap-3 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {new Date(activity.date).toLocaleDateString('fr-FR')}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {activity.location}
                      </span>
                    </div>
                  </div>
                  <Badge className="bg-gradient-to-r from-yellow-400 to-amber-500 text-white border-0">
                    +{activity.points}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Stats Tab */}
        <TabsContent value="stats">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                  Progression Mensuelle
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Points ce mois</span>
                      <span className="font-bold">850 / 1000</span>
                    </div>
                    <Progress value={85} className="h-2" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Activités participées</span>
                      <span className="font-bold">12 / 15</span>
                    </div>
                    <Progress value={80} className="h-2" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Défis complétés</span>
                      <span className="font-bold">8 / 10</span>
                    </div>
                    <Progress value={80} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-6 h-6 text-purple-600" />
                  Catégories Préférées
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  { category: 'Cuisine', count: 12, color: 'from-orange-400 to-red-500' },
                  { category: 'Sport', count: 10, color: 'from-green-400 to-emerald-500' },
                  { category: 'Social', count: 8, color: 'from-pink-400 to-rose-500' },
                  { category: 'Culture', count: 6, color: 'from-purple-400 to-violet-500' },
                ].map((item, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">{item.category}</span>
                      <span className="text-sm text-gray-600">{item.count} activités</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className={`h-full bg-gradient-to-r ${item.color} rounded-full`}
                        style={{ width: `${(item.count / 12) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
