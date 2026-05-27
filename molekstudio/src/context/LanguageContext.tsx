import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'fr';

interface LanguageContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    'brand.name': 'Molek',
    'brand.suffix': 'Studio',
    'brand.tagline': 'Global Play Center',
    'nav.main': 'Nav Main',
    'nav.all': 'All Games',
    'nav.music': 'Music Tools',
    'nav.productivity': 'Productivity',
    'nav.seo': 'SEO Utils',
    'nav.popular': 'Popular Now',
    'nav.settings': 'Studio Settings',
    'search.placeholder': 'Search our engine for 150+ micro-tools...',
    'header.traffic': 'Global Traffic',
    'header.submit': 'SUBMIT TOOL',
    'hero.badge': 'Recommended by Community',
    'hero.title.1': 'EXPERIENCE THE',
    'hero.title.yellow': 'LIMITLESS',
    'hero.title.2': 'STUDIO.',
    'hero.description': 'The ultimate destination for viral precision games, MIDI music generators, and industrial-grade utility tools.',
    'hero.cta': 'EXPLORE THE ARCHIVE',
    'hero.side.title': 'INSANE REACTION?',
    'hero.side.score': 'Global High Score: 142ms',
    'hero.side.cta': 'PLAY REACTIVE SNIPER',
    'section.grid': 'The Grid',
    'tool.engine_v': 'Engine v4',
    'tool.execute': 'Execute Engine',
    'tool.not_found': 'ENGINE NOT FOUND',
    'tool.not_found.desc': 'The requested tool engine or gaming system is not registered on our node grid.',
    'tool.return': 'RETURN TO HUB ARCHIVE',
    'tool.back': 'Back to Archive',
    'tool.share': 'Share Result',
    'tool.init_engine': 'INITIALIZE ENGINE',
    'tool.status': 'System Core: Activated',
    'tool.meta': 'ENGINE v4.0.2 // DISTRIBUTED NODE',
    'tool.fps': '120 FPS',
    'tool.fps_sub': 'REFRESH',
    'tool.latency': '14MS',
    'tool.latency_sub': 'LATENCY',
    'tool.secure': 'SSL',
    'tool.secure_sub': 'SECURE',
    'tool.related': 'Industrial Archive // Index 2026',
    'tool.back_grid': 'BACK TO HUB GRID',
    'sponsor': 'Sponsor',
    'sponsor.unit': 'Monetag Unit',
    'settings.title': 'Studio Settings',
    'settings.desc': 'Configure your personal experience across Molek Studio engines.',
    'settings.language': 'Active Language',
    'settings.domain': 'Primary Domain',
    'settings.server': 'Server Node',
    'settings.server_status': 'Fully Operational',
    'settings.latency': 'Your Latency to Node',
    'settings.save': 'Save Configuration',
    'settings.saved': 'Settings saved successfully!'
  },
  fr: {
    'brand.name': 'Molek',
    'brand.suffix': 'Studio',
    'brand.tagline': 'Centre de Jeu Global',
    'nav.main': 'Navigation Principale',
    'nav.all': 'Tous les Jeux',
    'nav.music': 'Outils Musicaux',
    'nav.productivity': 'Productivité',
    'nav.seo': 'Outils Référencement',
    'nav.popular': 'Tendances Actuelles',
    'nav.settings': 'Paramètres Studio',
    'search.placeholder': 'Rechercher un outil parmi plus de 150...',
    'header.traffic': 'Trafic Global',
    'header.submit': 'SOUMETTRE UN OUTIL',
    'hero.badge': 'Recommandé par la Communauté',
    'hero.title.1': 'DÉCOUVREZ LE',
    'hero.title.yellow': 'STUDIO',
    'hero.title.2': 'SANS LIMITES.',
    'hero.description': 'La destination ultime pour les jeux de précision viraux, les générateurs de musique MIDI et les outils industriels de pointe.',
    'hero.cta': 'EXPLORER LES OUTILS',
    'hero.side.title': 'RÉFLEXES ULTRA RAPIDES ?',
    'hero.side.score': 'Score Mondial : 142ms',
    'hero.side.cta': 'JOUER AU SNIPER RÉACTIF',
    'section.grid': 'La Grille d\'Outils',
    'tool.engine_v': 'Moteur v4',
    'tool.execute': 'Lancer le Moteur',
    'tool.not_found': 'MOTEUR INTROUVABLE',
    'tool.not_found.desc': 'L\'outil sélectionné n\'est pas référencé sur notre grille réseau distribuée.',
    'tool.return': 'RETOURNER À L\'ACCUEIL',
    'tool.back': 'Retourner à l\'Accueil',
    'tool.share': 'Partager le Résultat',
    'tool.init_engine': 'DÉMARRER L\'OUTIL',
    'tool.status': 'Cœur Système : Activé',
    'tool.meta': 'MOTEUR v4.0.2 // NOEUD DISTRIBUÉ',
    'tool.fps': '120 FPS',
    'tool.fps_sub': 'RAFRAÎCHISSEMENT',
    'tool.latency': '14MS',
    'tool.latency_sub': 'LATENCE',
    'tool.secure': 'SSL',
    'tool.secure_sub': 'SÉCURISÉ',
    'tool.related': 'Archives Industrielles // Index 2026',
    'tool.back_grid': 'RETOURNER À LA GRILLE',
    'sponsor': 'Sponsorisé',
    'sponsor.unit': 'Unité Monetag',
    'settings.title': 'Paramètres du Studio',
    'settings.desc': 'Configurez votre expérience de navigation sur les moteurs de Molek Studio.',
    'settings.language': 'Langue Active',
    'settings.domain': 'Domaine Principal',
    'settings.server': 'Serveur Réseau',
    'settings.server_status': 'Pleinement Opérationnel',
    'settings.latency': 'Votre latence réseau',
    'settings.save': 'Enregistrer la Configuration',
    'settings.saved': 'Paramètres sauvegardés avec succès !'
  }
};

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const stored = localStorage.getItem('molek_language');
    if (stored === 'en' || stored === 'fr') return stored;
    return 'fr'; // default to French first since user is French, or fallback to English if preferred.
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('molek_language', lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || translations['en'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
