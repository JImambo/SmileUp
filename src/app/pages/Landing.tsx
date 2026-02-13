import { Link } from 'react-router';
import { 
  Sparkles, 
  Users, 
  Trophy, 
  Calendar, 
  Heart, 
  Zap, 
  Target,
  ArrowRight,
  CheckCircle2,
  Star
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';

export function Landing() {
  const features = [
    {
      icon: Trophy,
      title: 'Système de Points & Niveaux',
      description: 'Gagnez des points en participant aux activités et montez de niveau dans la communauté.',
      color: 'from-yellow-400 to-amber-500',
    },
    {
      icon: Calendar,
      title: 'Activités Communautaires',
      description: 'Découvrez et participez à des activités variées : sport, culture, cuisine et bien plus.',
      color: 'from-blue-400 to-cyan-500',
    },
    {
      icon: Target,
      title: 'Défis Quotidiens',
      description: 'Relevez des défis quotidiens, hebdomadaires et mensuels pour gagner des badges exclusifs.',
      color: 'from-purple-400 to-pink-500',
    },
    {
      icon: Users,
      title: 'Connexions Sociales',
      description: 'Rencontrez vos colocataires et créez des liens durables dans votre co-living.',
      color: 'from-green-400 to-emerald-500',
    },
    {
      icon: Sparkles,
      title: 'Recommandations Personnalisées',
      description: 'Notre algorithme vous suggère les activités qui correspondent le mieux à vos centres d\'intérêt.',
      color: 'from-pink-400 to-rose-500',
    },
    {
      icon: Zap,
      title: 'Temps Réel',
      description: 'Recevez des notifications instantanées pour les nouvelles activités et défis.',
      color: 'from-indigo-400 to-blue-500',
    },
  ];

  const testimonials = [
    {
      name: 'Sophie Martin',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      text: 'SmileUp a transformé mon expérience en co-living ! J\'ai rencontré des personnes incroyables.',
      role: 'Niveau 12',
    },
    {
      name: 'Thomas Leblanc',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
      text: 'Les défis quotidiens sont super motivants. J\'adore le système de gamification !',
      role: 'Niveau 11',
    },
    {
      name: 'Emma Laurent',
      avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150',
      text: 'Grâce à SmileUp, je participe à des activités que je n\'aurais jamais découvertes seule.',
      role: 'Niveau 7',
    },
  ];

  const stats = [
    { label: 'Utilisateurs Actifs', value: '500+' },
    { label: 'Activités Organisées', value: '1,200+' },
    { label: 'Badges Débloqués', value: '3,500+' },
    { label: 'Connexions Créées', value: '8,000+' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob" />
          <div className="absolute top-40 right-10 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000" />
          <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
          <div className="text-center">
            {/* Logo */}
            <div className="flex items-center justify-center gap-3 mb-8">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-xl">
                <span className="text-4xl">😊</span>
              </div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                SmileUp
              </h1>
            </div>

            {/* Tagline */}
            <h2 className="text-5xl sm:text-6xl font-bold mb-6 leading-tight">
              Transformez votre{' '}
              <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                Co-Living
              </span>
              <br />
              en Expérience Inoubliable
            </h2>

            <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
              Une plateforme gamifiée pour créer des liens authentiques, participer à des activités passionnantes 
              et construire une communauté soudée dans votre espace de vie partagé.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Link to="/signup">
                <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-6 text-lg shadow-xl hover:shadow-2xl transition-all">
                  Commencer Gratuitement
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="outline" className="border-2 border-purple-600 text-purple-600 hover:bg-purple-50 px-8 py-6 text-lg">
                  Se Connecter
                </Button>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <span>100% Gratuit</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <span>Inscription en 30 secondes</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" />
                <span>500+ utilisateurs actifs</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 mb-24">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <Card key={index} className="border-0 shadow-xl bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6 text-center">
                <p className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </p>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h3 className="text-4xl font-bold mb-4">Fonctionnalités Puissantes</h3>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Tout ce dont vous avez besoin pour créer une communauté vivante et engagée
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="border-0 shadow-xl hover:shadow-2xl transition-shadow bg-white/80 backdrop-blur-sm">
                <CardContent className="p-8">
                  <div className={`w-14 h-14 bg-gradient-to-r ${feature.color} rounded-xl flex items-center justify-center mb-4`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h4 className="text-xl font-bold mb-3">{feature.title}</h4>
                  <p className="text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-white/50 backdrop-blur-sm py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h3 className="text-4xl font-bold mb-4">Ce que disent nos membres</h3>
            <p className="text-xl text-gray-600">Des milliers de personnes ont déjà transformé leur expérience</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-xl bg-white">
                <CardContent className="p-8">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>
                  <div className="flex items-center gap-3">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full"
                    />
                    <div>
                      <p className="font-bold">{testimonial.name}</p>
                      <p className="text-sm text-gray-600">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <Card className="border-0 shadow-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white overflow-hidden">
          <CardContent className="p-12 text-center relative">
            <div className="absolute inset-0 bg-black/10" />
            <div className="relative">
              <h3 className="text-4xl font-bold mb-4">Prêt à Rejoindre la Communauté ?</h3>
              <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
                Inscrivez-vous gratuitement et commencez à vivre une expérience de co-living unique
              </p>
              <Link to="/signup">
                <Button className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-6 text-lg shadow-xl">
                  Créer mon compte maintenant
                  <Sparkles className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur-sm border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <span className="text-2xl">😊</span>
              </div>
              <div>
                <p className="font-bold text-lg">SmileUp</p>
                <p className="text-sm text-gray-600">Cohésion Communautaire</p>
              </div>
            </div>
            <p className="text-gray-600 text-sm">
              © 2026 SmileUp. Tous droits réservés.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
