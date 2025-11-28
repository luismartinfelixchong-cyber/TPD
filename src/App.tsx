import { useState, useEffect } from 'react';
import { Toaster } from 'sonner';
import { SplashScreen } from './components/SplashScreen';
import { OnboardingScreen } from './components/OnboardingScreen';
import { AuthScreen } from './components/AuthScreen';
import { TermsScreen } from './components/TermsScreen';
import { HomeScreen } from './components/HomeScreen';
import { CalendarScreen } from './components/CalendarScreen';
import { StatsScreen } from './components/StatsScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { CreateEditDateScreen } from './components/CreateEditDateScreen';
import { MapScreen } from './components/MapScreen';
import { ExploreScreen } from './components/ExploreScreen';
import { EventsScreen } from './components/EventsScreen';
import { RestaurantsScreen } from './components/RestaurantsScreen';
import { CoupleFeedScreen } from './components/CoupleFeedScreen';
import { AIGeneratorScreen } from './components/AIGeneratorScreen';
import { ChatScreen } from './components/ChatScreen';

export type Screen = 
  | 'splash' 
  | 'onboarding' 
  | 'auth' 
  | 'terms' 
  | 'home' 
  | 'calendar' 
  | 'stats' 
  | 'profile'
  | 'create-date'
  | 'edit-date'
  | 'map'
  | 'explore'
  | 'events'
  | 'event-detail'
  | 'restaurants'
  | 'restaurant-detail'
  | 'couple-feed'
  | 'experiences'
  | 'ai-generator'
  | 'route-planner'
  | 'travel-planner'
  | 'chat';

export interface User {
  id: string;
  name: string;
  email: string;
  isGuest: boolean;
  points?: number;
}

export interface DateEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  type: 'dinner' | 'cinema' | 'activity' | 'surprise' | 'custom';
  budget?: number;
  location?: string;
  notes?: string;
  reminder: boolean;
  completed?: boolean;
}

export interface Place {
  id: string;
  name: string;
  type: 'restaurant' | 'rooftop' | 'viewpoint' | 'bar' | 'activity';
  rating: number;
  priceLevel: number;
  distance: number;
  imageUrl: string;
  lat: number;
  lng: number;
  description: string;
  atmosphere: string[];
}

export interface Event {
  id: string;
  title: string;
  category: 'concert' | 'theater' | 'escape-room' | 'gastro' | 'surprise';
  date: string;
  price: number;
  imageUrl: string;
  rating: number;
  location: string;
  description: string;
  highlights: string[];
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  priceLevel: number;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  atmosphere: string[];
  menu?: string;
  distance: number;
  availability: boolean;
}

export interface ChatMessage {
  id: string;
  sender: 'me' | 'partner';
  message: string;
  timestamp: Date;
  type: 'text' | 'suggestion' | 'location';
  suggestionData?: any;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('splash');
  const [user, setUser] = useState<User | null>(null);
  const [dates, setDates] = useState<DateEvent[]>([
    {
      id: '1',
      title: 'Cena Romántica',
      date: '2025-11-28',
      time: '20:00',
      type: 'dinner',
      budget: 120,
      location: 'Restaurante La Luna',
      notes: 'Reserva confirmada',
      reminder: true
    },
    {
      id: '2',
      title: 'Noche de Cine',
      date: '2025-12-05',
      time: '19:30',
      type: 'cinema',
      budget: 40,
      location: 'Cinesa',
      reminder: true
    }
  ]);
  const [selectedDate, setSelectedDate] = useState<DateEvent | null>(null);

  useEffect(() => {
    // Simulate splash screen duration
    const timer = setTimeout(() => {
      setCurrentScreen('onboarding');
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (email: string, name: string) => {
    setUser({ id: '1', name, email, isGuest: false });
    setCurrentScreen('home');
  };

  const handleGuestMode = () => {
    setUser({ id: 'guest', name: 'Invitado', email: '', isGuest: true });
    setCurrentScreen('home');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentScreen('auth');
  };

  const handleCreateDate = (dateEvent: Omit<DateEvent, 'id'>) => {
    const newDate: DateEvent = {
      ...dateEvent,
      id: Date.now().toString()
    };
    setDates([...dates, newDate]);
    setCurrentScreen('calendar');
  };

  const handleUpdateDate = (id: string, dateEvent: Omit<DateEvent, 'id'>) => {
    setDates(dates.map(d => d.id === id ? { ...dateEvent, id } : d));
    setSelectedDate(null);
    setCurrentScreen('calendar');
  };

  const handleDeleteDate = (id: string) => {
    setDates(dates.filter(d => d.id !== id));
    setSelectedDate(null);
    setCurrentScreen('calendar');
  };

  const handleEditDate = (date: DateEvent) => {
    setSelectedDate(date);
    setCurrentScreen('edit-date');
  };

  if (currentScreen === 'splash') {
    return <SplashScreen />;
  }

  if (currentScreen === 'onboarding') {
    return <OnboardingScreen onComplete={() => setCurrentScreen('auth')} />;
  }

  if (currentScreen === 'auth') {
    return (
      <AuthScreen 
        onLogin={handleLogin}
        onGuestMode={handleGuestMode}
        onShowTerms={() => setCurrentScreen('terms')}
      />
    );
  }

  if (currentScreen === 'terms') {
    return (
      <TermsScreen 
        onAccept={() => setCurrentScreen('auth')}
        onBack={() => setCurrentScreen('auth')}
      />
    );
  }

  if (currentScreen === 'home') {
    return (
      <HomeScreen
        user={user}
        dates={dates}
        onNavigate={setCurrentScreen}
      />
    );
  }

  if (currentScreen === 'calendar') {
    return (
      <CalendarScreen
        dates={dates}
        onNavigate={setCurrentScreen}
        onEditDate={handleEditDate}
        onDeleteDate={(date) => handleDeleteDate(date.id)}
      />
    );
  }

  if (currentScreen === 'stats') {
    return (
      <StatsScreen
        dates={dates}
        onNavigate={setCurrentScreen}
      />
    );
  }

  if (currentScreen === 'profile') {
    return (
      <ProfileScreen
        user={user}
        onNavigate={setCurrentScreen}
        onLogout={handleLogout}
      />
    );
  }

  if (currentScreen === 'create-date') {
    return (
      <CreateEditDateScreen
        mode="create"
        onSave={handleCreateDate}
        onCancel={() => setCurrentScreen('home')}
      />
    );
  }

  if (currentScreen === 'edit-date' && selectedDate) {
    return (
      <CreateEditDateScreen
        mode="edit"
        initialDate={selectedDate}
        onSave={(dateEvent) => handleUpdateDate(selectedDate.id, dateEvent)}
        onDelete={() => handleDeleteDate(selectedDate.id)}
        onCancel={() => {
          setSelectedDate(null);
          setCurrentScreen('calendar');
        }}
      />
    );
  }

  if (currentScreen === 'map') {
    return <MapScreen onNavigate={setCurrentScreen} />;
  }

  if (currentScreen === 'explore') {
    return <ExploreScreen onNavigate={setCurrentScreen} />;
  }

  if (currentScreen === 'events') {
    return <EventsScreen onNavigate={setCurrentScreen} />;
  }

  if (currentScreen === 'restaurants') {
    return <RestaurantsScreen onNavigate={setCurrentScreen} />;
  }

  if (currentScreen === 'couple-feed') {
    return <CoupleFeedScreen onNavigate={setCurrentScreen} />;
  }

  if (currentScreen === 'ai-generator') {
    return <AIGeneratorScreen onNavigate={setCurrentScreen} />;
  }

  if (currentScreen === 'chat') {
    return <ChatScreen onNavigate={setCurrentScreen} />;
  }

  return (
    <>
      <HomeScreen user={user} dates={dates} onNavigate={setCurrentScreen} />
      <Toaster position="top-center" />
    </>
  );
}