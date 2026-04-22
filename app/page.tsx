'use client'

import { useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import LandingScreen from '@/components/screens/landing-screen'
import ChatScreen from '@/components/screens/chat-screen'
import TimelineScreen from '@/components/screens/timeline-screen'
import FloatingActionButton from '@/components/floating-action-button'

type Screen = 'landing' | 'chat' | 'timeline'

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('landing')
  const { theme, setTheme } = useTheme()

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Header */}
      <header className="border-b-4 border-border bg-background sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold font-serif">SHARP</h1>
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 border-4 border-border rounded-lg bg-secondary text-secondary-foreground hover:shadow-md transition-shadow font-bold"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden">
        {currentScreen === 'landing' && (
          <LandingScreen onNavigateToChat={() => setCurrentScreen('chat')} />
        )}
        {currentScreen === 'chat' && (
          <ChatScreen 
            onNavigateToTimeline={() => setCurrentScreen('timeline')} 
            onBackToLanding={() => setCurrentScreen('landing')}
          />
        )}
        {currentScreen === 'timeline' && (
          <TimelineScreen onBackToChat={() => setCurrentScreen('chat')} />
        )}
      </main>

      {/* Floating Action Button - visible on all screens */}
      {currentScreen === 'landing' && (
        <FloatingActionButton onClick={() => setCurrentScreen('chat')} />
      )}
      {currentScreen === 'chat' && (
        <FloatingActionButton onClick={() => setCurrentScreen('timeline')} />
      )}
    </div>
  )
}
