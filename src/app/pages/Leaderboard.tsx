import { useState } from 'react';
import { Trophy, TrendingUp, Medal, Crown, Flame } from 'lucide-react';
import { leaderboard, currentUser } from '../data/mockData';
import { Card, CardContent } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Badge } from '../components/ui/badge';

type TimeFrame = 'all' | 'monthly' | 'weekly';

export function Leaderboard() {
  const [timeFrame, setTimeFrame] = useState<TimeFrame>('all');

  const currentUserEntry = leaderboard.find(entry => entry.user.id === currentUser.id);

  const getPointsForTimeFrame = (entry: typeof leaderboard[0]) => {
    switch (timeFrame) {
      case 'weekly':
        return entry.weeklyPoints;
      case 'monthly':
        return entry.monthlyPoints;
      default:
        return entry.points;
    }
  };

  const sortedLeaderboard = [...leaderboard].sort(
    (a, b) => getPointsForTimeFrame(b) - getPointsForTimeFrame(a)
  );

  const getMedalIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return { icon: Crown, color: 'text-yellow-500', bg: 'bg-yellow-100' };
      case 2:
        return { icon: Medal, color: 'text-gray-400', bg: 'bg-gray-100' };
      case 3:
        return { icon: Medal, color: 'text-amber-600', bg: 'bg-amber-100' };
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6 pb-20 sm:pb-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-3xl p-8 text-white shadow-xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
            <Trophy className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Classement Communautaire</h1>
            <p className="text-white/80">Découvrez les membres les plus actifs</p>
          </div>
        </div>
      </div>

      {/* Current User Position */}
      {currentUserEntry && (
        <Card className="border-2 border-purple-300 shadow-xl bg-gradient-to-r from-purple-50 to-pink-50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-16 h-16 rounded-full border-4 border-white shadow-lg"
                  />
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg">
                    {currentUserEntry.rank}
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-1">Votre position</p>
                  <p className="font-bold text-xl">{currentUser.name}</p>
                  <p className="text-sm text-gray-600">Niveau {currentUser.level}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  {getPointsForTimeFrame(currentUserEntry)}
                </p>
                <p className="text-sm text-gray-600">points</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Time Frame Selector */}
      <Tabs value={timeFrame} onValueChange={(value) => setTimeFrame(value as TimeFrame)}>
        <TabsList className="grid w-full grid-cols-3 bg-white border-2 border-gray-200">
          <TabsTrigger 
            value="all" 
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white"
          >
            Tout Temps
          </TabsTrigger>
          <TabsTrigger 
            value="monthly" 
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white"
          >
            Ce Mois
          </TabsTrigger>
          <TabsTrigger 
            value="weekly" 
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white"
          >
            Cette Semaine
          </TabsTrigger>
        </TabsList>

        <TabsContent value={timeFrame} className="mt-6">
          {/* Podium */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            {/* 2nd Place */}
            {sortedLeaderboard[1] && (
              <PodiumCard 
                entry={sortedLeaderboard[1]} 
                rank={2} 
                points={getPointsForTimeFrame(sortedLeaderboard[1])}
                height="h-40"
              />
            )}
            
            {/* 1st Place */}
            {sortedLeaderboard[0] && (
              <PodiumCard 
                entry={sortedLeaderboard[0]} 
                rank={1} 
                points={getPointsForTimeFrame(sortedLeaderboard[0])}
                height="h-48"
              />
            )}
            
            {/* 3rd Place */}
            {sortedLeaderboard[2] && (
              <PodiumCard 
                entry={sortedLeaderboard[2]} 
                rank={3} 
                points={getPointsForTimeFrame(sortedLeaderboard[2])}
                height="h-32"
              />
            )}
          </div>

          {/* Full Leaderboard */}
          <Card className="border-0 shadow-xl">
            <CardContent className="p-6">
              <div className="space-y-3">
                {sortedLeaderboard.map((entry, index) => {
                  const rank = index + 1;
                  const medal = getMedalIcon(rank);
                  const isCurrentUser = entry.user.id === currentUser.id;
                  const points = getPointsForTimeFrame(entry);

                  return (
                    <div
                      key={entry.user.id}
                      className={`flex items-center gap-4 p-4 rounded-xl transition-all ${
                        isCurrentUser
                          ? 'bg-gradient-to-r from-purple-100 to-pink-100 border-2 border-purple-300 shadow-md'
                          : rank <= 3
                            ? 'bg-gradient-to-br from-white to-gray-50 border-2 border-gray-200'
                            : 'bg-white border border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      {/* Rank */}
                      <div className="w-12 flex items-center justify-center">
                        {medal ? (
                          <div className={`w-10 h-10 ${medal.bg} rounded-full flex items-center justify-center`}>
                            <medal.icon className={`w-6 h-6 ${medal.color}`} />
                          </div>
                        ) : (
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg ${
                            isCurrentUser 
                              ? 'bg-purple-600 text-white' 
                              : 'bg-gray-100 text-gray-600'
                          }`}>
                            {rank}
                          </div>
                        )}
                      </div>

                      {/* User Info */}
                      <div className="relative">
                        <img
                          src={entry.user.avatar}
                          alt={entry.user.name}
                          className={`w-14 h-14 rounded-full border-2 ${
                            isCurrentUser ? 'border-purple-400' : 'border-white'
                          } shadow-md`}
                        />
                        {rank === 1 && (
                          <div className="absolute -top-1 -right-1">
                            <Flame className="w-6 h-6 text-orange-500 animate-pulse" />
                          </div>
                        )}
                      </div>

                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className={`font-bold ${isCurrentUser ? 'text-purple-900' : 'text-gray-900'}`}>
                            {entry.user.name}
                          </p>
                          {isCurrentUser && (
                            <Badge className="bg-purple-600 text-white border-0 text-xs">
                              Vous
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-3 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <TrendingUp className="w-3 h-3" />
                            Niveau {entry.user.level}
                          </span>
                          {entry.user.badges.length > 0 && (
                            <span className="flex items-center gap-1">
                              <Trophy className="w-3 h-3" />
                              {entry.user.badges.length} badges
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Points */}
                      <div className="text-right">
                        <p className={`text-2xl font-bold ${
                          isCurrentUser 
                            ? 'bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent' 
                            : 'text-gray-900'
                        }`}>
                          {points}
                        </p>
                        <p className="text-sm text-gray-500">points</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function PodiumCard({ 
  entry, 
  rank, 
  points, 
  height 
}: { 
  entry: typeof leaderboard[0]; 
  rank: number; 
  points: number;
  height: string;
}) {
  const colors = {
    1: 'from-yellow-400 to-amber-500',
    2: 'from-gray-300 to-gray-400',
    3: 'from-amber-600 to-orange-600',
  };

  const icons = {
    1: Crown,
    2: Medal,
    3: Medal,
  };

  const Icon = icons[rank as keyof typeof icons];

  return (
    <div className={`flex flex-col items-center ${rank === 1 ? 'order-2' : rank === 2 ? 'order-1' : 'order-3'}`}>
      <div className="relative mb-3">
        <img
          src={entry.user.avatar}
          alt={entry.user.name}
          className={`w-20 h-20 rounded-full border-4 border-white shadow-xl ${rank === 1 ? 'ring-4 ring-yellow-400' : ''}`}
        />
        <div className={`absolute -bottom-2 left-1/2 -translate-x-1/2 w-10 h-10 bg-gradient-to-r ${colors[rank as keyof typeof colors]} rounded-full flex items-center justify-center shadow-lg`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
      <p className="font-bold text-center mb-1 text-sm">{entry.user.name}</p>
      <p className="text-2xl font-bold mb-2">{points}</p>
      <Card className={`w-full border-0 shadow-lg bg-gradient-to-br ${colors[rank as keyof typeof colors]}`}>
        <CardContent className={`${height} flex flex-col items-center justify-center text-white`}>
          <span className="text-4xl font-bold">{rank}</span>
          <span className="text-sm mt-1 opacity-90">
            {rank === 1 ? '1er' : rank === 2 ? '2ème' : '3ème'}
          </span>
        </CardContent>
      </Card>
    </div>
  );
}
