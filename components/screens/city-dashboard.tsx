'use client'

import { Cloud, Droplets, Wind, Users } from 'lucide-react'

export default function CityDashboard() {
  const cities = [
    {
      name: 'Jakarta',
      pollution: 'Moderate',
      pollutionLevel: 65,
      temperature: 28,
      humidity: 85,
      population: '10.9M',
      rating: 4.5,
    },
    {
      name: 'Bali',
      pollution: 'Good',
      pollutionLevel: 35,
      temperature: 26,
      humidity: 80,
      population: '4.2M',
      rating: 4.8,
    },
    {
      name: 'Surabaya',
      pollution: 'Moderate',
      pollutionLevel: 58,
      temperature: 29,
      humidity: 88,
      population: '2.8M',
      rating: 4.3,
    },
    {
      name: 'Yogyakarta',
      pollution: 'Good',
      pollutionLevel: 38,
      temperature: 27,
      humidity: 82,
      population: '3.7M',
      rating: 4.7,
    },
    {
      name: 'Medan',
      pollution: 'Moderate',
      pollutionLevel: 62,
      temperature: 27,
      humidity: 86,
      population: '2.2M',
      rating: 4.4,
    },
    {
      name: 'Bandung',
      pollution: 'Moderate',
      pollutionLevel: 55,
      temperature: 22,
      humidity: 78,
      population: '2.5M',
      rating: 4.6,
    },
  ]

  const getPollutionColor = (level: number) => {
    if (level < 50) return 'bg-green-500'
    if (level < 100) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  const getPollutionLabel = (level: number) => {
    if (level < 50) return 'Bagus'
    if (level < 100) return 'Sedang'
    return 'Buruk'
  }

  return (
    <div className="w-full h-full overflow-y-auto bg-background">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-4xl font-bold font-serif mb-2">Keadaan Kotaku</h2>
          <p className="text-lg text-foreground/70">
            Pantau kondisi udara, cuaca, dan statistik kota-kota Indonesia
          </p>
        </div>

        {/* City Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {cities.map((city) => (
            <div
              key={city.name}
              className="bg-card border-4 border-border rounded-lg overflow-hidden hover:shadow-md transition-shadow"
            >
              {/* City Header with Pollution Bar */}
              <div className="bg-gradient-to-r from-primary/20 to-secondary/20 p-6 border-b-4 border-border">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-3xl font-bold font-serif mb-1">{city.name}</h3>
                    <p className="text-sm font-bold text-foreground/60">
                      Populasi: {city.population}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">⭐ {city.rating}</div>
                  </div>
                </div>

                {/* Pollution Level Bar */}
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-bold">Kualitas Udara</span>
                  <span className="text-sm font-bold">{getPollutionLabel(city.pollutionLevel)} ({city.pollutionLevel})</span>
                </div>
                <div className="w-full h-4 bg-muted border-3 border-border rounded-full overflow-hidden">
                  <div
                    className={`h-full ${getPollutionColor(city.pollutionLevel)} transition-all`}
                    style={{ width: `${city.pollutionLevel}%` }}
                  />
                </div>
              </div>

              {/* Stats Grid */}
              <div className="p-6 grid grid-cols-2 gap-4">
                <div className="bg-muted border-4 border-border rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Cloud size={20} className="text-primary" />
                    <span className="text-sm font-bold">Suhu</span>
                  </div>
                  <div className="text-3xl font-bold font-serif">{city.temperature}°C</div>
                </div>

                <div className="bg-muted border-4 border-border rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Droplets size={20} className="text-secondary" />
                    <span className="text-sm font-bold">Kelembaban</span>
                  </div>
                  <div className="text-3xl font-bold font-serif">{city.humidity}%</div>
                </div>

                <div className="bg-muted border-4 border-border rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Wind size={20} className="text-accent" />
                    <span className="text-sm font-bold">Angin</span>
                  </div>
                  <div className="text-3xl font-bold font-serif">{Math.floor(Math.random() * 20) + 5} km/h</div>
                </div>

                <div className="bg-muted border-4 border-border rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Users size={20} className="text-primary" />
                    <span className="text-sm font-bold">Wisatawan</span>
                  </div>
                  <div className="text-2xl font-bold font-serif">{Math.floor(Math.random() * 500) + 200}K/bln</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Info Section */}
        <div className="mt-8 bg-accent/10 border-4 border-accent rounded-lg p-6">
          <h3 className="text-xl font-bold font-serif mb-2">Informasi Kualitas Udara</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 border-2 border-border rounded" />
              <span>
                <strong>Bagus (0-50)</strong> - Aman untuk segala aktivitas outdoor
              </span>
            </li>
            <li className="flex items-center gap-2">
              <div className="w-4 h-4 bg-yellow-500 border-2 border-border rounded" />
              <span>
                <strong>Sedang (50-100)</strong> - Batasi aktivitas outdoor intensif
              </span>
            </li>
            <li className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 border-2 border-border rounded" />
              <span>
                <strong>Buruk (100+)</strong> - Hindari aktivitas outdoor
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
