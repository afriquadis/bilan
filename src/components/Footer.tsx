'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  HeartIcon,
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  GlobeAltIcon,
  ArrowUpIcon
} from '@heroicons/react/24/outline';
import { Button } from '@/components/ui/modern-components';
import { cn } from '@/lib/utils';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    services: [
        { name: 'Diagnostic IA', href: '/diagnostic' },
      { name: 'Consultation', href: '/consultation' },
        { name: 'Pharmacie', href: '/pharmacie' },
      { name: 'Tableau de bord', href: '/dashboard' },
    ],
    company: [
        { name: 'À propos', href: '/about' },
      { name: 'Notre équipe', href: '/team' },
        { name: 'Carrières', href: '/careers' },
        { name: 'Presse', href: '/press' },
    ],
    support: [
      { name: 'Centre d\'aide', href: '/help' },
      { name: 'Contact', href: '/contact' },
      { name: 'FAQ', href: '/faq' },
      { name: 'Statut', href: '/status' },
    ],
    legal: [
        { name: 'Conditions d\'utilisation', href: '/terms' },
        { name: 'Politique de confidentialité', href: '/privacy' },
        { name: 'Cookies', href: '/cookies' },
      { name: 'RGPD', href: '/gdpr' },
      ]
  };

  const socialLinks = [
    { name: 'Facebook', href: '#', icon: '📘' },
    { name: 'Twitter', href: '#', icon: '🐦' },
    { name: 'Instagram', href: '#', icon: '📷' },
    { name: 'LinkedIn', href: '#', icon: '💼' },
  ];

  const contactInfo = [
    { icon: EnvelopeIcon, text: 'contact@afriquadis.com', href: 'mailto:contact@afriquadis.com' },
    { icon: PhoneIcon, text: '+33 1 23 45 67 89', href: 'tel:+33123456789' },
    { icon: MapPinIcon, text: 'Paris, France', href: '#' },
    { icon: GlobeAltIcon, text: 'www.afriquadis.com', href: 'https://www.afriquadis.com' },
  ];

  return (
    <footer className="bg-neutral-900 text-white">
      {/* Bouton retour en haut */}
        <div className="mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex justify-end">
          <Button
            variant="ghost"
            size="sm"
            onClick={scrollToTop}
            className="text-neutral-400 hover:text-white hover:bg-neutral-800"
            aria-label="Retour en haut"
          >
            <ArrowUpIcon className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Contenu principal du footer */}
        <div className="mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Logo et description */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
                <HeartIcon className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold">AFRIQUADIS</h3>
                <p className="text-sm text-neutral-400">Santé Intelligente</p>
              </div>
            </div>
            <p className="text-neutral-400 text-sm mb-6 leading-relaxed">
              Votre partenaire de confiance pour une santé connectée et intelligente. 
              Diagnostic IA, consultations expertes et pharmacie intégrée.
            </p>
            
            {/* Informations de contact */}
            <div className="space-y-2">
              {contactInfo.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="flex items-center space-x-2 text-neutral-400 hover:text-white transition-colors duration-200 text-sm"
                >
                  <item.icon className="w-4 h-4" />
                  <span>{item.text}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                        <Link
                          href={link.href}
                    className="text-neutral-400 hover:text-white transition-colors duration-200 text-sm"
                        >
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

          {/* Entreprise */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Entreprise</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-neutral-400 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Support</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="text-neutral-400 hover:text-white transition-colors duration-200 text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
        </div>
      </div>

            {/* Newsletter */}
        <div className="mt-12 pt-8 border-t border-neutral-800">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h4 className="text-lg font-semibold mb-2">Restez informé</h4>
              <p className="text-neutral-400 text-sm">
                Recevez nos dernières actualités et conseils santé directement dans votre boîte mail.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  placeholder="Votre adresse email"
                className="flex-1 px-4 py-2 bg-neutral-800 border border-neutral-700 rounded-lg text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <Button
                variant="primary"
                size="md"
                className="whitespace-nowrap"
              >
                  S'abonner
              </Button>
            </div>
              </div>
            </div>

            {/* Réseaux sociaux */}
        <div className="mt-8 pt-8 border-t border-neutral-800">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center space-x-4">
              <span className="text-sm text-neutral-400">Suivez-nous :</span>
              <div className="flex space-x-2">
                {socialLinks.map((social, index) => (
                <a
                    key={index}
                  href={social.href}
                    className="p-2 bg-neutral-800 rounded-lg hover:bg-neutral-700 transition-colors duration-200 text-lg"
                  aria-label={social.name}
                >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
            
            {/* Liens légaux */}
            <div className="flex flex-wrap gap-4 text-sm">
              {footerLinks.legal.map((link, index) => (
                <Link
                  key={index}
                  href={link.href}
                  className="text-neutral-400 hover:text-white transition-colors duration-200"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-neutral-800">
        <div className="mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-neutral-400">
              &copy; 2024 AFRIQUADIS. Tous droits réservés.
            </p>
            <div className="flex items-center space-x-2 text-sm text-neutral-400">
              <span>Fait avec</span>
              <HeartIcon className="w-4 h-4 text-red-500" />
              <span>pour votre santé</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
