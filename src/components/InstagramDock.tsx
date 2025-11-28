import { Heart, Compass, Plus, Camera, User } from 'lucide-react';
import { Button } from './ui/button';
import type { Screen } from '../App';

interface InstagramDockProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export function InstagramDock({ currentScreen, onNavigate }: InstagramDockProps) {
  const isActive = (screen: Screen) => currentScreen === screen;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40">
      <div className="max-w-2xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Home */}
          <Button
            variant="ghost"
            size="icon"
            className={`hover:bg-transparent ${
              isActive('home') ? 'text-gray-900' : 'text-gray-700 hover:text-gray-900'
            }`}
            onClick={() => onNavigate('home')}
          >
            {isActive('home') ? (
              <Heart className="w-7 h-7 fill-pink-600 text-pink-600" />
            ) : (
              <Heart className="w-7 h-7" />
            )}
          </Button>

          {/* Explore */}
          <Button
            variant="ghost"
            size="icon"
            className={`hover:bg-transparent ${
              isActive('explore') ? 'text-gray-900' : 'text-gray-700 hover:text-gray-900'
            }`}
            onClick={() => onNavigate('explore')}
          >
            {isActive('explore') ? (
              <Compass className="w-7 h-7 fill-gray-900" />
            ) : (
              <Compass className="w-7 h-7" />
            )}
          </Button>

          {/* Create */}
          <Button
            variant="ghost"
            size="icon"
            className="text-gray-700 hover:bg-transparent hover:text-gray-900"
            onClick={() => onNavigate('create-date')}
          >
            <div className={`w-7 h-7 border-2 rounded-md flex items-center justify-center ${
              isActive('create-date') ? 'border-pink-600' : 'border-gray-900'
            }`}>
              <Plus className={`w-5 h-5 ${isActive('create-date') ? 'text-pink-600' : 'text-gray-900'}`} />
            </div>
          </Button>

          {/* Feed */}
          <Button
            variant="ghost"
            size="icon"
            className={`hover:bg-transparent ${
              isActive('couple-feed') ? 'text-gray-900' : 'text-gray-700 hover:text-gray-900'
            }`}
            onClick={() => onNavigate('couple-feed')}
          >
            {isActive('couple-feed') ? (
              <Camera className="w-7 h-7 fill-gray-900" />
            ) : (
              <Camera className="w-7 h-7" />
            )}
          </Button>

          {/* Profile */}
          <Button
            variant="ghost"
            size="icon"
            className="text-gray-700 hover:bg-transparent hover:text-gray-900"
            onClick={() => onNavigate('profile')}
          >
            <div className={`w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-rose-500 flex items-center justify-center ${
              isActive('profile') ? 'ring-2 ring-gray-900' : 'ring-1 ring-gray-300'
            }`}>
              <User className="w-5 h-5 text-white" />
            </div>
          </Button>
        </div>
      </div>
    </nav>
  );
}
