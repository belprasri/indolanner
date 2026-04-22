'use client'

import { Home, MapPin, Newspaper, Navigation } from 'lucide-react'

interface NavbarProps {
  currentScreen: 'home' | 'city' | 'news' | 'detail'
  onScreenChange: (screen: 'home' | 'city' | 'news' | 'detail') => void
}

export default function Navbar({ currentScreen, onScreenChange }: NavbarProps) {
  const navItems = [
    { id: 'home', label: 'Destinasi Unggulan', icon: Home },
    { id: 'city', label: 'Keadaan Kotaku', icon: MapPin },
    { id: 'news', label: 'Berita Terkini', icon: Newspaper },
  ] as const

  return (
    <nav className="border-t-4 border-border bg-background sticky bottom-0 z-40">
      <div className="max-w-6xl mx-auto px-4 py-2">
        <div className="flex gap-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = currentScreen === item.id
            return (
              <button
                key={item.id}
                onClick={() => onScreenChange(item.id as any)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 border-4 border-border rounded-lg font-bold transition-all ${
                  isActive
                    ? 'bg-primary text-primary-foreground shadow-md'
                    : 'bg-secondary text-secondary-foreground hover:shadow-sm'
                }`}
              >
                <Icon size={20} />
                <span className="text-sm">{item.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
