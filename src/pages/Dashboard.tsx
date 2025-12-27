import React from 'react';
import { Sparkles, Zap, MessageSquare, Library, TrendingUp } from 'lucide-react';
import { useAppStore } from '../store/useAppStore';
import { Card, CardBody, CardHeader } from '../components/Card';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { formatNumber } from '../utils/helpers';
import { AI_MODELS } from '../utils/aiModels';

const Dashboard: React.FC = () => {
  const { user, setShowGeneratorModal, setShowCreditModal } = useAppStore();

  const stats = [
    {
      icon: <Sparkles className="w-6 h-6" />,
      label: 'Total Generations',
      value: '0',
      color: 'from-neon-purple to-neon-pink',
    },
    {
      icon: <Zap className="w-6 h-6" />,
      label: 'Credits Available',
      value: formatNumber(user?.credits || 0),
      color: 'from-neon-cyan to-blue-500',
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      label: 'Conversations',
      value: '0',
      color: 'from-neon-orange to-red-500',
    },
    {
      icon: <Library className="w-6 h-6" />,
      label: 'Media Items',
      value: '0',
      color: 'from-green-500 to-emerald-500',
    },
  ];

  const featuredModels = AI_MODELS.slice(0, 6);

  return (
    <div className="p-6 space-y-8">
      {/* Welcome Section */}
      <div className="space-y-2">
        <h1 className="text-4xl font-bold text-white">
          Welcome back, <span className="text-gradient">{user?.username}</span>!
        </h1>
        <p className="text-gray-400">Create stunning content with AI-powered tools</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} hover>
            <CardBody className="space-y-4">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center text-white`}>
                {stat.icon}
              </div>
              <div>
                <p className="text-gray-400 text-sm">{stat.label}</p>
                <p className="text-3xl font-bold text-white">{stat.value}</p>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-neon-purple" />
              Quick Start
            </h2>
          </CardHeader>
          <CardBody className="space-y-4">
            <p className="text-gray-400">
              Start creating amazing content with our AI models. Choose from images, videos, audio, 3D models, and animations.
            </p>
            <div className="flex gap-3">
              <Button
                variant="primary"
                onClick={() => setShowGeneratorModal(true)}
                icon={<Sparkles className="w-4 h-4" />}
              >
                Start Creating
              </Button>
              <Button variant="secondary">Learn More</Button>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-neon-cyan" />
              Credits Status
            </h2>
          </CardHeader>
          <CardBody className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Available Credits</span>
                <span className="text-2xl font-bold text-white">{formatNumber(user?.credits || 0)}</span>
              </div>
              <div className="w-full bg-dark-800 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-neon-cyan to-neon-purple h-2 rounded-full"
                  style={{ width: '75%' }}
                />
              </div>
            </div>
            <Button
              variant="primary"
              onClick={() => setShowCreditModal(true)}
              icon={<Zap className="w-4 h-4" />}
              className="w-full"
            >
              Buy More Credits
            </Button>
          </CardBody>
        </Card>
      </div>

      {/* Featured Models */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-neon-purple" />
            Featured AI Models
          </h2>
          <Button variant="ghost" size="sm">View All</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredModels.map((model) => (
            <Card key={model.id} hover>
              <CardBody className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-3xl mb-2">{model.icon}</div>
                    <h3 className="text-lg font-bold text-white">{model.name}</h3>
                    <p className="text-sm text-gray-400">{model.category}</p>
                  </div>
                  <Badge variant="primary" size="sm">
                    {model.cost} credits
                  </Badge>
                </div>
                <p className="text-gray-400 text-sm">{model.description}</p>
                <div className="flex flex-wrap gap-2">
                  {model.features.slice(0, 2).map((feature, idx) => (
                    <Badge key={idx} variant="info" size="sm">
                      {feature}
                    </Badge>
                  ))}
                </div>
                <Button
                  variant="primary"
                  size="sm"
                  className="w-full"
                  onClick={() => setShowGeneratorModal(true)}
                >
                  Use Model
                </Button>
              </CardBody>
            </Card>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <h2 className="text-xl font-bold text-white">Recent Activity</h2>
        </CardHeader>
        <CardBody>
          <div className="text-center py-8">
            <p className="text-gray-400">No recent activity yet. Start creating to see your activity here!</p>
          </div>
        </CardBody>
      </Card>
    </div>
  );
};

export default Dashboard;
