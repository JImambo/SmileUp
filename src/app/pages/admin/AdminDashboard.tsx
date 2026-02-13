import { useState } from 'react';
import { useNavigate } from 'react-router';
import { UsersManagement } from './UsersManagement';
import { ActivitiesManagement } from './ActivitiesManagement';
import { ChallengesManagement } from './ChallengesManagement';
import { AnalyticsDashboard } from './AnalyticsDashboard';
import { ModerationPanel } from './ModerationPanel';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { 
  Users, 
  Calendar, 
  Trophy, 
  Activity, 
  TrendingUp, 
  LogOut, 
  BarChart3,
  Home,
  Settings
} from 'lucide-react';
import { useData } from '../../context/DataContext';

export function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  const { activities, challenges } = useData();

  const pendingCount = activities.filter(a => a.status === 'pending').length + 
                       challenges.filter(c => c.status === 'pending').length;

  const stats = [
    {
      label: 'Utilisateurs Total',
      value: '524',
      change: '+12%',
      icon: Users,
      color: 'from-blue-400 to-cyan-500',
    },
    {
      label: 'Activités ce Mois',
      value: '89',
      change: '+23%',
      icon: Calendar,
      color: 'from-green-400 to-emerald-500',
    },
    {
      label: 'Taux d\'Engagement',
      value: '87%',
      change: '+5%',
      icon: TrendingUp,
      color: 'from-purple-400 to-pink-500',
    },
    {
      label: 'Défis Actifs',
      value: '24',
      change: '+8%',
      icon: Trophy,
      color: 'from-yellow-400 to-amber-500',
    },
  ];

  const recentActivities = [
    {
      user: 'Sophie Martin',
      action: 'a créé une nouvelle activité',
      activity: 'Yoga du Matin',
      time: 'Il y a 5 minutes',
    },
    {
      user: 'Thomas Leblanc',
      action: 'a atteint le niveau',
      activity: 'Niveau 12',
      time: 'Il y a 15 minutes',
    },
    {
      user: 'Emma Laurent',
      action: 'a complété le défi',
      activity: 'Saint-Valentin Spécial',
      time: 'Il y a 1 heure',
    },
    {
      user: 'Marco Rossi',
      action: 'a rejoint l\'activité',
      activity: 'Atelier Cuisine Italienne',
      time: 'Il y a 2 heures',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <span className="text-2xl">👑</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  SmileUp Admin
                </h1>
                <p className="text-xs text-gray-500">Panneau d'administration</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button 
                onClick={() => navigate('/')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                title="Retour à l'accueil"
              >
                <Home className="w-5 h-5 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Settings className="w-5 h-5 text-gray-600" />
              </button>
              <div className="flex items-center gap-2 bg-purple-100 px-4 py-2 rounded-full">
                <span className="text-sm font-medium text-purple-900">Administrateur</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-5 bg-white border-2 border-gray-200 mb-8">
            <TabsTrigger 
              value="overview"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white"
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              Vue d'ensemble
            </TabsTrigger>
            <TabsTrigger 
              value="moderation"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white relative"
            >
              <Activity className="w-4 h-4 mr-2" />
              Modération
              {pendingCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {pendingCount}
                </span>
              )}
            </TabsTrigger>
            <TabsTrigger 
              value="users"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white"
            >
              <Users className="w-4 h-4 mr-2" />
              Utilisateurs
            </TabsTrigger>
            <TabsTrigger 
              value="activities"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Activités
            </TabsTrigger>
            <TabsTrigger 
              value="challenges"
              className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white"
            >
              <Trophy className="w-4 h-4 mr-2" />
              Défis
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <Card key={index} className="border-0 shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                          {stat.change}
                        </span>
                      </div>
                      <p className="text-2xl font-bold mb-1">{stat.value}</p>
                      <p className="text-sm text-gray-600">{stat.label}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

            {/* Analytics & Recent Activity */}
            <div className="grid lg:grid-cols-3 gap-6">
              {/* Analytics */}
              <div className="lg:col-span-2">
                <AnalyticsDashboard />
              </div>

              {/* Recent Activity */}
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5 text-purple-600" />
                    Activité Récente
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div key={index} className="flex gap-3 pb-4 border-b border-gray-100 last:border-0 last:pb-0">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mt-2 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm">
                          <span className="font-medium text-gray-900">{activity.user}</span>
                          {' '}
                          <span className="text-gray-600">{activity.action}</span>
                          {' '}
                          <span className="font-medium text-purple-600">{activity.activity}</span>
                        </p>
                        <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Moderation Tab */}
          <TabsContent value="moderation">
            <ModerationPanel />
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users">
            <UsersManagement />
          </TabsContent>

          {/* Activities Tab */}
          <TabsContent value="activities">
            <ActivitiesManagement />
          </TabsContent>

          {/* Challenges Tab */}
          <TabsContent value="challenges">
            <ChallengesManagement />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}