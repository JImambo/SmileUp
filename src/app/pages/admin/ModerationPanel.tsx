import { useState } from 'react';
import { Activity, Challenge } from '../../types';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  Calendar, 
  Users, 
  MapPin, 
  Trophy,
  Target,
  AlertCircle
} from 'lucide-react';
import { Textarea } from '../../components/ui/textarea';
import { Label } from '../../components/ui/label';
import { useData } from '../../context/DataContext';
import { useAuth } from '../../context/AuthContext';

const categoryColors = {
  sport: 'bg-green-100 text-green-700',
  culture: 'bg-purple-100 text-purple-700',
  cuisine: 'bg-orange-100 text-orange-700',
  jeux: 'bg-blue-100 text-blue-700',
  social: 'bg-pink-100 text-pink-700',
  créatif: 'bg-yellow-100 text-yellow-700',
  apprentissage: 'bg-indigo-100 text-indigo-700',
};

export function ModerationPanel() {
  const [rejectionReason, setRejectionReason] = useState('');
  const [selectedItem, setSelectedItem] = useState<{ type: 'activity' | 'challenge', id: string } | null>(null);

  const { activities, challenges, approveActivity, rejectActivity, approveChallenge, rejectChallenge } = useData();
  const { user } = useAuth();

  const pendingActivities = activities.filter(a => a.status === 'pending');
  const pendingChallenges = challenges.filter(c => c.status === 'pending');

  const handleApprove = (type: 'activity' | 'challenge', id: string) => {
    const reviewerName = user?.name || 'Admin';
    
    if (type === 'activity') {
      approveActivity(id, reviewerName);
    } else {
      approveChallenge(id, reviewerName);
    }
    
    // Show success message with animation
    const itemType = type === 'activity' ? 'Activité' : 'Défi';
    alert(`✅ ${itemType} approuvé(e) avec succès ! Elle est maintenant visible pour tous les utilisateurs.`);
  };

  const handleReject = (type: 'activity' | 'challenge', id: string) => {
    if (!rejectionReason.trim()) {
      alert('Veuillez fournir une raison pour le rejet');
      return;
    }
    
    const reviewerName = user?.name || 'Admin';
    
    if (type === 'activity') {
      rejectActivity(id, reviewerName, rejectionReason);
    } else {
      rejectChallenge(id, reviewerName, rejectionReason);
    }
    
    const itemType = type === 'activity' ? 'Activité' : 'Défi';
    alert(`❌ ${itemType} rejeté(e). Le créateur sera notifié.`);
    setRejectionReason('');
    setSelectedItem(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <AlertCircle className="w-6 h-6 text-orange-600" />
              Modération des Soumissions
            </CardTitle>
            <div className="flex gap-3">
              <Badge className="bg-orange-100 text-orange-700 px-4 py-2 text-sm">
                {pendingActivities.length} Activité(s) en attente
              </Badge>
              <Badge className="bg-purple-100 text-purple-700 px-4 py-2 text-sm">
                {pendingChallenges.length} Défi(s) en attente
              </Badge>
            </div>
          </div>
        </CardHeader>
      </Card>

      <Tabs defaultValue="activities">
        <TabsList className="grid w-full grid-cols-2 bg-white border-2 border-gray-200">
          <TabsTrigger 
            value="activities"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-cyan-600 data-[state=active]:text-white"
          >
            <Calendar className="w-4 h-4 mr-2" />
            Activités ({pendingActivities.length})
          </TabsTrigger>
          <TabsTrigger 
            value="challenges"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-600 data-[state=active]:to-pink-600 data-[state=active]:text-white"
          >
            <Trophy className="w-4 h-4 mr-2" />
            Défis ({pendingChallenges.length})
          </TabsTrigger>
        </TabsList>

        {/* Pending Activities */}
        <TabsContent value="activities" className="space-y-4">
          {pendingActivities.length === 0 ? (
            <Card className="border-0 shadow-lg">
              <CardContent className="p-12 text-center">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Aucune activité en attente</h3>
                <p className="text-gray-600">Toutes les soumissions ont été traitées !</p>
              </CardContent>
            </Card>
          ) : (
            pendingActivities.map((activity) => (
              <ActivityReviewCard
                key={activity.id}
                activity={activity}
                onApprove={() => handleApprove('activity', activity.id)}
                onReject={() => setSelectedItem({ type: 'activity', id: activity.id })}
                isRejecting={selectedItem?.type === 'activity' && selectedItem?.id === activity.id}
                rejectionReason={rejectionReason}
                setRejectionReason={setRejectionReason}
                handleReject={() => handleReject('activity', activity.id)}
                cancelReject={() => {
                  setSelectedItem(null);
                  setRejectionReason('');
                }}
              />
            ))
          )}
        </TabsContent>

        {/* Pending Challenges */}
        <TabsContent value="challenges" className="space-y-4">
          {pendingChallenges.length === 0 ? (
            <Card className="border-0 shadow-lg">
              <CardContent className="p-12 text-center">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Aucun défi en attente</h3>
                <p className="text-gray-600">Toutes les soumissions ont été traitées !</p>
              </CardContent>
            </Card>
          ) : (
            pendingChallenges.map((challenge) => (
              <ChallengeReviewCard
                key={challenge.id}
                challenge={challenge}
                onApprove={() => handleApprove('challenge', challenge.id)}
                onReject={() => setSelectedItem({ type: 'challenge', id: challenge.id })}
                isRejecting={selectedItem?.type === 'challenge' && selectedItem?.id === challenge.id}
                rejectionReason={rejectionReason}
                setRejectionReason={setRejectionReason}
                handleReject={() => handleReject('challenge', challenge.id)}
                cancelReject={() => {
                  setSelectedItem(null);
                  setRejectionReason('');
                }}
              />
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

interface ActivityReviewCardProps {
  activity: Activity;
  onApprove: () => void;
  onReject: () => void;
  isRejecting: boolean;
  rejectionReason: string;
  setRejectionReason: (reason: string) => void;
  handleReject: () => void;
  cancelReject: () => void;
}

function ActivityReviewCard({
  activity,
  onApprove,
  onReject,
  isRejecting,
  rejectionReason,
  setRejectionReason,
  handleReject,
  cancelReject,
}: ActivityReviewCardProps) {
  return (
    <Card className="border-2 border-orange-200 shadow-lg">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Image */}
          <div className="lg:w-64 flex-shrink-0">
            <img
              src={activity.imageUrl}
              alt={activity.title}
              className="w-full h-48 object-cover rounded-lg"
            />
            <Badge className={`mt-3 ${categoryColors[activity.category]} border-0`}>
              {activity.category}
            </Badge>
          </div>

          {/* Content */}
          <div className="flex-1">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold mb-2">{activity.title}</h3>
                <p className="text-sm text-gray-600 mb-1">
                  Proposé par <span className="font-medium">{activity.organizer}</span>
                </p>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Clock className="w-4 h-4" />
                  Soumis le {new Date(activity.submittedDate).toLocaleDateString('fr-FR')}
                </div>
              </div>
              <div className="text-right">
                <div className="bg-gradient-to-r from-yellow-400 to-amber-500 text-white rounded-full px-4 py-2 font-bold shadow-md">
                  +{activity.points}
                </div>
                <p className="text-xs text-gray-500 mt-1">points</p>
              </div>
            </div>

            <p className="text-gray-700 mb-4">{activity.description}</p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="w-4 h-4 text-gray-600" />
                <div>
                  <p className="text-xs text-gray-500">Date</p>
                  <p className="font-medium">{new Date(activity.date).toLocaleDateString('fr-FR')}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-gray-600" />
                <div>
                  <p className="text-xs text-gray-500">Heure</p>
                  <p className="font-medium">{activity.time}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-gray-600" />
                <div>
                  <p className="text-xs text-gray-500">Lieu</p>
                  <p className="font-medium truncate">{activity.location}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Users className="w-4 h-4 text-gray-600" />
                <div>
                  <p className="text-xs text-gray-500">Participants</p>
                  <p className="font-medium">Max {activity.maxParticipants}</p>
                </div>
              </div>
            </div>

            {!isRejecting ? (
              <div className="flex gap-3">
                <Button
                  onClick={onApprove}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Approuver
                </Button>
                <Button
                  onClick={onReject}
                  variant="outline"
                  className="flex-1 border-2 border-red-600 text-red-600 hover:bg-red-50"
                >
                  <XCircle className="w-4 h-4 mr-2" />
                  Rejeter
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <Label htmlFor="rejection-reason">Raison du rejet</Label>
                  <Textarea
                    id="rejection-reason"
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    placeholder="Expliquez pourquoi cette activité est rejetée..."
                    className="mt-2"
                    rows={3}
                  />
                </div>
                <div className="flex gap-3">
                  <Button
                    onClick={handleReject}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                  >
                    Confirmer le rejet
                  </Button>
                  <Button
                    onClick={cancelReject}
                    variant="outline"
                    className="flex-1"
                  >
                    Annuler
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

interface ChallengeReviewCardProps {
  challenge: Challenge;
  onApprove: () => void;
  onReject: () => void;
  isRejecting: boolean;
  rejectionReason: string;
  setRejectionReason: (reason: string) => void;
  handleReject: () => void;
  cancelReject: () => void;
}

function ChallengeReviewCard({
  challenge,
  onApprove,
  onReject,
  isRejecting,
  rejectionReason,
  setRejectionReason,
  handleReject,
  cancelReject,
}: ChallengeReviewCardProps) {
  const challengeTypeColors = {
    daily: 'bg-yellow-100 text-yellow-700',
    weekly: 'bg-blue-100 text-blue-700',
    monthly: 'bg-purple-100 text-purple-700',
    special: 'bg-green-100 text-green-700',
  };

  return (
    <Card className="border-2 border-orange-200 shadow-lg">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge className={challengeTypeColors[challenge.type]}>
                    {challenge.type === 'daily' ? 'Quotidien' :
                     challenge.type === 'weekly' ? 'Hebdomadaire' :
                     challenge.type === 'monthly' ? 'Mensuel' : 'Spécial'}
                  </Badge>
                  <Badge className={`${categoryColors[challenge.category]} border-0`}>
                    {challenge.category}
                  </Badge>
                </div>
                <h3 className="text-2xl font-bold mb-2">{challenge.title}</h3>
                <p className="text-sm text-gray-600 mb-1">
                  Proposé par <span className="font-medium">{challenge.createdBy}</span>
                </p>
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Clock className="w-4 h-4" />
                  Soumis le {new Date(challenge.submittedDate).toLocaleDateString('fr-FR')}
                </div>
              </div>
              <div className="text-right">
                <div className="bg-gradient-to-r from-purple-400 to-pink-500 text-white rounded-full px-4 py-2 font-bold shadow-md">
                  +{challenge.points}
                </div>
                <p className="text-xs text-gray-500 mt-1">points</p>
              </div>
            </div>

            <p className="text-gray-700 mb-4">{challenge.description}</p>

            <div className="grid grid-cols-2 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2 text-sm">
                <Target className="w-4 h-4 text-gray-600" />
                <div>
                  <p className="text-xs text-gray-500">Objectif</p>
                  <p className="font-medium">{challenge.target}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="w-4 h-4 text-gray-600" />
                <div>
                  <p className="text-xs text-gray-500">Deadline</p>
                  <p className="font-medium">{new Date(challenge.deadline).toLocaleDateString('fr-FR')}</p>
                </div>
              </div>
            </div>

            {!isRejecting ? (
              <div className="flex gap-3">
                <Button
                  onClick={onApprove}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Approuver
                </Button>
                <Button
                  onClick={onReject}
                  variant="outline"
                  className="flex-1 border-2 border-red-600 text-red-600 hover:bg-red-50"
                >
                  <XCircle className="w-4 h-4 mr-2" />
                  Rejeter
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                <div>
                  <Label htmlFor="rejection-reason-challenge">Raison du rejet</Label>
                  <Textarea
                    id="rejection-reason-challenge"
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    placeholder="Expliquez pourquoi ce défi est rejeté..."
                    className="mt-2"
                    rows={3}
                  />
                </div>
                <div className="flex gap-3">
                  <Button
                    onClick={handleReject}
                    className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                  >
                    Confirmer le rejet
                  </Button>
                  <Button
                    onClick={cancelReject}
                    variant="outline"
                    className="flex-1"
                  >
                    Annuler
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}