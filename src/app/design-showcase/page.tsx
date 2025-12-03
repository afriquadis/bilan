'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  HeartIcon,
  BeakerIcon,
  UserGroupIcon,
  ChartBarIcon,
  ClockIcon,
  StarIcon,
  FireIcon,
  SparklesIcon,
  CalendarIcon,
  CpuChipIcon,
  DevicePhoneMobileIcon,
  CheckCircleIcon,
  XCircleIcon,
  InformationCircleIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import { 
  Card, 
  CardBody, 
  CardHeader, 
  CardFooter,
  Button, 
  Input, 
  Badge, 
  Avatar, 
  Divider, 
  Skeleton,
  Container,
  Section,
  Grid,
  useAnimation
} from '@/components/ui/modern-components';
import { cn } from '@/lib/utils';

export default function DesignShowcasePage() {
  const [loading, setLoading] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const { fadeInUp, fadeInLeft, fadeInRight, scaleIn } = useAnimation();

  const handleButtonClick = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  const stats = [
    { label: 'Utilisateurs actifs', value: '2,156', trend: '+12%', color: 'blue' },
    { label: 'Diagnostics', value: '1,247', trend: '+8%', color: 'green' },
    { label: 'Consultations', value: '89', trend: '+5%', color: 'purple' },
    { label: 'Satisfaction', value: '98.5%', trend: '+0.2%', color: 'orange' }
  ];

  const features = [
    {
      icon: CpuChipIcon,
      title: 'Diagnostic IA Avancé',
      description: 'Analyse intelligente de vos symptômes avec notre IA médicale',
      color: 'blue'
    },
    {
      icon: UserGroupIcon,
      title: 'Consultations Expertes',
      description: 'Connectez-vous avec des professionnels de santé qualifiés',
      color: 'green'
    },
    {
      icon: ChartBarIcon,
      title: 'Suivi Personnalisé',
      description: 'Tableaux de bord détaillés pour suivre votre santé',
      color: 'purple'
    },
    {
      icon: HeartIcon,
      title: 'Pharmacie Intégrée',
      description: 'Commandez vos médicaments directement depuis la plateforme',
      color: 'orange'
    }
  ];

  const testimonials = [
    {
      name: 'Marie Dubois',
      role: 'Patient',
      content: 'AFRIQUADIS a révolutionné ma façon de gérer ma santé. Le diagnostic IA est incroyablement précis.',
      avatar: 'MD',
      rating: 5
    },
    {
      name: 'Dr. Jean Martin',
      role: 'Médecin',
      content: 'Une plateforme exceptionnelle qui facilite le suivi des patients et améliore les diagnostics.',
      avatar: 'JM',
      rating: 5
    },
    {
      name: 'Sophie Laurent',
      role: 'Patient',
      content: 'Interface intuitive et consultations de qualité. Je recommande vivement AFRIQUADIS.',
      avatar: 'SL',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-white to-primary-50">
      
      {/* Hero Section */}
      <Section spacing="lg" background="default">
        <Container size="lg">
          <motion.div
            initial={fadeInUp.initial}
            animate={fadeInUp.animate}
            transition={fadeInUp.transition}
            className="text-center"
          >
            <Badge variant="info" className="mb-4">
              <SparklesIcon className="w-4 h-4 mr-2" />
              Nouveau Design
            </Badge>
            
            <h1 className="text-h1 mb-6">
              Design System Moderne
            </h1>
            
            <p className="text-xl text-neutral-600 mb-8 max-w-3xl mx-auto">
              Découvrez notre nouveau système de design moderne, fluide et responsive 
              conçu pour offrir une expérience utilisateur exceptionnelle sur tous les appareils.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" size="lg" onClick={handleButtonClick}>
                <HeartIcon className="w-5 h-5 mr-2" />
                Commencer maintenant
              </Button>
              <Button variant="outline" size="lg">
                En savoir plus
              </Button>
            </div>
          </motion.div>
        </Container>
      </Section>

      {/* Statistiques */}
      <Section spacing="md" background="muted">
        <Container>
          <motion.div
            initial={fadeInUp.initial}
            animate={fadeInUp.animate}
            transition={{ ...fadeInUp.transition, delay: 0.2 }}
          >
            <h2 className="text-h2 text-center mb-12">Statistiques en temps réel</h2>
            <Grid cols={4} gap="md">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={scaleIn.initial}
                  animate={scaleIn.animate}
                  transition={{ ...scaleIn.transition, delay: index * 0.1 }}
                >
                  <Card hover>
                    <CardBody className="text-center">
                      <div className={`w-12 h-12 bg-${stat.color}-100 rounded-xl flex items-center justify-center mx-auto mb-4`}>
                        <BeakerIcon className={`w-6 h-6 text-${stat.color}-600`} />
                      </div>
                      <div className="text-3xl font-bold text-neutral-900 mb-2">{stat.value}</div>
                      <div className="text-sm text-neutral-600 mb-2">{stat.label}</div>
                      <Badge variant="success" size="sm">{stat.trend}</Badge>
                    </CardBody>
                  </Card>
                </motion.div>
              ))}
            </Grid>
          </motion.div>
        </Container>
      </Section>

      {/* Fonctionnalités */}
      <Section spacing="lg" background="default">
        <Container>
          <motion.div
            initial={fadeInUp.initial}
            animate={fadeInUp.animate}
            transition={{ ...fadeInUp.transition, delay: 0.4 }}
          >
            <h2 className="text-h2 text-center mb-12">Fonctionnalités principales</h2>
            <Grid cols={4} gap="lg">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={fadeInLeft.initial}
                  animate={fadeInLeft.animate}
                  transition={{ ...fadeInLeft.transition, delay: index * 0.1 }}
                >
                  <Card hover>
                    <CardBody>
                      <div className={`w-16 h-16 bg-gradient-to-br from-${feature.color}-500 to-${feature.color}-600 rounded-2xl flex items-center justify-center mb-6`}>
                        <feature.icon className="w-8 h-8 text-white" />
                      </div>
                      <h3 className="text-xl font-semibold text-neutral-900 mb-3">{feature.title}</h3>
                      <p className="text-neutral-600">{feature.description}</p>
                    </CardBody>
                  </Card>
                </motion.div>
              ))}
            </Grid>
          </motion.div>
        </Container>
      </Section>

      {/* Composants UI */}
      <Section spacing="lg" background="primary">
        <Container>
          <motion.div
            initial={fadeInUp.initial}
            animate={fadeInUp.animate}
            transition={{ ...fadeInUp.transition, delay: 0.6 }}
          >
            <h2 className="text-h2 text-center mb-12 text-white">Composants UI</h2>
            
            <Grid cols={2} gap="lg">
              
              {/* Boutons */}
              <Card variant="elevated">
                <CardHeader>
                  <h3 className="text-h4">Boutons</h3>
                </CardHeader>
                <CardBody>
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      <Button variant="primary" size="sm">Primary</Button>
                      <Button variant="secondary" size="sm">Secondary</Button>
                      <Button variant="outline" size="sm">Outline</Button>
                      <Button variant="ghost" size="sm">Ghost</Button>
                      <Button variant="danger" size="sm">Danger</Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Button variant="primary" size="md">Medium</Button>
                      <Button variant="primary" size="lg">Large</Button>
                      <Button variant="primary" size="xl">Extra Large</Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Button variant="primary" loading>Loading</Button>
                      <Button variant="primary" disabled>Disabled</Button>
                    </div>
                  </div>
                </CardBody>
              </Card>

              {/* Inputs */}
              <Card variant="elevated">
                <CardHeader>
                  <h3 className="text-h4">Inputs</h3>
                </CardHeader>
                <CardBody>
                  <div className="space-y-4">
                    <Input
                      label="Nom complet"
                      placeholder="Entrez votre nom"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                    />
                    <Input
                      label="Email"
                      type="email"
                      placeholder="votre@email.com"
                      icon={<HeartIcon className="w-4 h-4" />}
                      iconPosition="left"
                    />
                    <Input
                      label="Mot de passe"
                      type="password"
                      placeholder="••••••••"
                      error="Le mot de passe doit contenir au moins 8 caractères"
                    />
                  </div>
                </CardBody>
              </Card>

              {/* Badges */}
              <Card variant="elevated">
                <CardHeader>
                  <h3 className="text-h4">Badges</h3>
                </CardHeader>
                <CardBody>
                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="default">Default</Badge>
                      <Badge variant="success">Success</Badge>
                      <Badge variant="warning">Warning</Badge>
                      <Badge variant="error">Error</Badge>
                      <Badge variant="info">Info</Badge>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="success" size="sm">Small</Badge>
                      <Badge variant="success" size="md">Medium</Badge>
                      <Badge variant="success" size="lg">Large</Badge>
                    </div>
                  </div>
                </CardBody>
              </Card>

              {/* Avatars */}
              <Card variant="elevated">
                <CardHeader>
                  <h3 className="text-h4">Avatars</h3>
                </CardHeader>
                <CardBody>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-4">
                      <Avatar size="sm" fallback="MD" />
                      <Avatar size="md" fallback="JM" />
                      <Avatar size="lg" fallback="SL" />
                      <Avatar size="xl" fallback="AB" />
                    </div>
                    <div className="flex items-center space-x-4">
                      <Avatar src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face" alt="John Doe" />
                      <Avatar src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face" alt="Jane Doe" />
                    </div>
                  </div>
                </CardBody>
              </Card>
            </Grid>
          </motion.div>
        </Container>
      </Section>

      {/* Témoignages */}
      <Section spacing="lg" background="default">
        <Container>
          <motion.div
            initial={fadeInUp.initial}
            animate={fadeInUp.animate}
            transition={{ ...fadeInUp.transition, delay: 0.8 }}
          >
            <h2 className="text-h2 text-center mb-12">Témoignages</h2>
            <Grid cols={3} gap="lg">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={testimonial.name}
                  initial={fadeInRight.initial}
                  animate={fadeInRight.animate}
                  transition={{ ...fadeInRight.transition, delay: index * 0.1 }}
                >
                  <Card hover>
                    <CardBody>
                      <div className="flex items-center mb-4">
                        <Avatar fallback={testimonial.avatar} size="md" />
                        <div className="ml-4">
                          <h4 className="font-semibold text-neutral-900">{testimonial.name}</h4>
                          <p className="text-sm text-neutral-500">{testimonial.role}</p>
                        </div>
                      </div>
                      <p className="text-neutral-600 mb-4">"{testimonial.content}"</p>
                      <div className="flex items-center">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <StarIcon key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                        ))}
                      </div>
                    </CardBody>
                  </Card>
                </motion.div>
              ))}
            </Grid>
          </motion.div>
        </Container>
      </Section>

      {/* Call to Action */}
      <Section spacing="lg" background="secondary">
        <Container>
          <motion.div
            initial={fadeInUp.initial}
            animate={fadeInUp.animate}
            transition={{ ...fadeInUp.transition, delay: 1.0 }}
            className="text-center"
          >
            <h2 className="text-h2 mb-6 text-white">Prêt à commencer ?</h2>
            <p className="text-xl text-secondary-100 mb-8 max-w-2xl mx-auto">
              Rejoignez des milliers d'utilisateurs qui font confiance à AFRIQUADIS 
              pour leur santé et leur bien-être.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" size="lg">
                <HeartIcon className="w-5 h-5 mr-2" />
                Commencer gratuitement
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-secondary-600">
                Voir la démo
              </Button>
            </div>
          </motion.div>
        </Container>
      </Section>
    </div>
  );
}
