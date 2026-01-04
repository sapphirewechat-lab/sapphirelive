/**
 * 🏎️ ENHANCED CAR RACING GAME
 * Fully responsive, touch-optimized, Chamet-style
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useResponsive } from '../../hooks/useResponsive';
import { useColors } from '../../hooks/useColors';
import { ResponsiveCard, ResponsiveGrid } from '../responsive/ResponsiveAdminWrapper';
import { ResponsiveHeading, ResponsiveBodyText } from '../typography/ResponsiveText';
import { Button } from '../ui/button';
import { toast } from 'sonner';
import { Zap, Trophy, Flag } from 'lucide-react';

interface Car {
  id: number;
  name: string;
  emoji: string;
  position: number;
  color: string;
  odds: number;
}

export function EnhancedCarRacingGame() {
  const { isMobile, viewport } = useResponsive();
  const colors = useColors();
  const [racing, setRacing] = useState(false);
  const [selectedCar, setSelectedCar] = useState<number | null>(null);
  const [betAmount, setBetAmount] = useState(100);
  const [cars, setCars] = useState<Car[]>([
    { id: 1, name: 'Red Thunder', emoji: '🏎️', position: 0, color: '#ef4444', odds: 2.5 },
    { id: 2, name: 'Blue Lightning', emoji: '🏎️', position: 0, color: '#3b82f6', odds: 3.0 },
    { id: 3, name: 'Purple Storm', emoji: '🏎️', position: 0, color: '#a855f7', odds: 2.8 },
    { id: 4, name: 'Pink Flash', emoji: '🏎️', position: 0, color: '#ec4899', odds: 3.5 }
  ]);

  // Adapt track to device - FULL WIDTH on mobile
  const trackWidth = isMobile ? viewport.width - 32 : 800;
  const trackHeight = isMobile ? Math.min(viewport.height * 0.4, 300) : 400;  // Dynamic height for mobile
  const carSize = isMobile ? { width: 'w-10', height: 'h-8', emoji: 'text-xl' } : { width: 'w-14', height: 'h-10', emoji: 'text-3xl' };

  const startRace = () => {
    if (!selectedCar) {
      toast.error('Please select a car first!');
      return;
    }

    if (racing) return;

    // Reset all positions
    setCars(prev => prev.map(car => ({ ...car, position: 0 })));
    setRacing(true);
    
    const raceInterval = setInterval(() => {
      setCars(prevCars => {
        const newCars = prevCars.map(car => ({
          ...car,
          position: Math.min(100, car.position + (Math.random() * 3 + 1))
        }));

        // Check for winner
        const winner = newCars.find(car => car.position >= 100);
        if (winner) {
          clearInterval(raceInterval);
          setRacing(false);
          
          if (winner.id === selectedCar) {
            const winnings = Math.floor(betAmount * winner.odds);
            toast.success(`🏆 ${winner.name} Won!`, {
              description: `Congratulations! You won ${winnings} Sapphires! 💎`
            });
          } else {
            toast.error(`😔 ${winner.name} won the race`, {
              description: 'Better luck next time!'
            });
          }
        }

        return newCars;
      });
    }, 100);
  };

  return (
    <ResponsiveCard noPadding>
      <div 
        className={`${isMobile ? 'p-4' : 'p-8'}`}
        style={{ background: colors.background.primary }}
      >
        {/* Title */}
        <div className="text-center mb-6">
          <ResponsiveHeading level={isMobile ? 3 : 2} gradient glow>
            🏎️ Car Racing
          </ResponsiveHeading>
          <ResponsiveBodyText muted className="mt-2">
            Choose your car and race to victory!
          </ResponsiveBodyText>
        </div>

        {/* Race Track */}
        <div 
          className="rounded-xl p-4 mb-6 relative overflow-hidden"
          style={{ 
            height: trackHeight,
            background: 'linear-gradient(180deg, #1f2937 0%, #111827 100%)',
            boxShadow: 'inset 0 4px 20px rgba(0,0,0,0.5)'
          }}
        >
          {/* Start Line */}
          <div 
            className="absolute left-4 top-0 bottom-0 w-1 opacity-30"
            style={{ 
              background: 'repeating-linear-gradient(0deg, white 0px, white 10px, transparent 10px, transparent 20px)'
            }}
          />
          
          {/* Finish Line */}
          <div 
            className="absolute right-4 top-0 bottom-0 w-2"
            style={{ 
              background: 'repeating-linear-gradient(45deg, #fbbf24 0px, #fbbf24 10px, #000 10px, #000 20px)'
            }}
          >
            <Flag className="absolute -top-2 left-1/2 -translate-x-1/2 w-6 h-6 text-yellow-400 animate-bounce" />
          </div>

          {/* Race Lanes */}
          <div className="relative h-full flex flex-col justify-around py-4">
            {cars.map((car, index) => (
              <div key={car.id} className="relative" style={{ height: `${100 / cars.length}%` }}>
                {/* Lane Line */}
                <div 
                  className="absolute inset-x-0 bottom-0 h-px opacity-20"
                  style={{ background: colors.border.light }}
                />

                {/* Car */}
                <motion.div
                  className={`
                    absolute top-1/2 -translate-y-1/2 rounded-lg flex items-center justify-center
                    ${carSize.width} ${carSize.height} ${carSize.emoji}
                    ${selectedCar === car.id ? 'ring-4 ring-yellow-400 scale-110' : ''}
                  `}
                  style={{
                    left: `${car.position}%`,
                    background: car.color,
                    boxShadow: selectedCar === car.id 
                      ? '0 0 20px rgba(250, 204, 21, 0.8), 0 0 40px rgba(250, 204, 21, 0.4)'
                      : `0 4px 12px ${car.color}80`,
                    cursor: racing ? 'default' : 'pointer',
                    transition: 'transform 0.2s'
                  }}
                  animate={{
                    left: `${Math.min(car.position, 95)}%`
                  }}
                  transition={{ type: "spring", stiffness: 50, damping: 20 }}
                  onClick={() => !racing && setSelectedCar(car.id)}
                  whileHover={!racing ? { scale: 1.1 } : {}}
                  whileTap={!racing ? { scale: 0.95 } : {}}
                >
                  {car.emoji}
                  {racing && car.position > 50 && (
                    <motion.div
                      className="absolute -left-2 opacity-50"
                      animate={{ x: [-5, 0], opacity: [0.5, 0] }}
                      transition={{ duration: 0.3, repeat: Infinity }}
                    >
                      💨
                    </motion.div>
                  )}
                </motion.div>

                {/* Car Info */}
                <div className={`absolute ${isMobile ? 'left-0 top-0' : 'left-0 top-1'}`}>
                  <ResponsiveBodyText 
                    variant="small" 
                    className={`font-semibold ${selectedCar === car.id ? 'text-yellow-400' : ''}`}
                    style={{ color: selectedCar === car.id ? '#fbbf24' : colors.text.secondary }}
                  >
                    {car.name}
                  </ResponsiveBodyText>
                  <ResponsiveBodyText variant="small" muted>
                    {car.odds}x odds
                  </ResponsiveBodyText>
                </div>
              </div>
            ))}
          </div>

          {/* Racing Effect */}
          {racing && (
            <motion.div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'linear-gradient(90deg, transparent 0%, rgba(168, 85, 247, 0.1) 50%, transparent 100%)'
              }}
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            />
          )}
        </div>

        {/* Controls */}
        <div className="space-y-4">
          {/* Car Selection */}
          <div>
            <ResponsiveBodyText variant="small" muted className="mb-2">
              Select Your Car
            </ResponsiveBodyText>
            <ResponsiveGrid cols={isMobile ? 2 : 4} gap="sm">
              {cars.map((car) => (
                <button
                  key={car.id}
                  onClick={() => setSelectedCar(car.id)}
                  disabled={racing}
                  className={`
                    p-3 rounded-lg border-2 transition-all transform
                    ${selectedCar === car.id
                      ? 'border-yellow-400 scale-105'
                      : 'border-transparent hover:border-gray-600'
                    }
                    ${racing ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:scale-105'}
                  `}
                  style={{
                    background: selectedCar === car.id 
                      ? `linear-gradient(135deg, ${car.color}40 0%, ${car.color}20 100%)`
                      : colors.surface.elevated
                  }}
                >
                  <div className="text-3xl mb-1">{car.emoji}</div>
                  <ResponsiveBodyText variant="small" className="font-semibold mb-1">
                    {car.name.split(' ')[0]}
                  </ResponsiveBodyText>
                  <ResponsiveBodyText variant="small" muted>
                    {car.odds}x
                  </ResponsiveBodyText>
                </button>
              ))}
            </ResponsiveGrid>
          </div>

          {/* Bet Amount */}
          <div>
            <ResponsiveBodyText variant="small" muted className="mb-2">
              Bet Amount
            </ResponsiveBodyText>
            <ResponsiveGrid cols={4} gap="sm">
              {[100, 500, 1000, 5000].map((amount) => (
                <button
                  key={amount}
                  onClick={() => setBetAmount(amount)}
                  disabled={racing}
                  className={`
                    py-3 rounded-lg font-semibold transition-all
                    ${betAmount === amount
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white scale-105'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    }
                    ${racing ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                  `}
                >
                  {amount} 💎
                </button>
              ))}
            </ResponsiveGrid>
          </div>

          {/* Start Race Button */}
          <Button
            onClick={startRace}
            disabled={racing || !selectedCar}
            className={`
              w-full h-14 text-lg font-bold
              bg-gradient-to-r from-purple-600 to-pink-600 
              hover:from-purple-700 hover:to-pink-700
              disabled:opacity-50 disabled:cursor-not-allowed
              transition-all transform active:scale-95
            `}
          >
            {racing ? (
              <>
                <Zap className="w-5 h-5 mr-2 animate-pulse" />
                Racing...
              </>
            ) : selectedCar ? (
              <>
                <Flag className="w-5 h-5 mr-2" />
                Start Race!
              </>
            ) : (
              <>
                <Trophy className="w-5 h-5 mr-2" />
                Select a Car First
              </>
            )}
          </Button>

          {/* Potential Winnings */}
          {selectedCar && !racing && (
            <div 
              className="text-center py-3 rounded-lg"
              style={{
                background: colors.surface.elevated,
                border: `1px solid ${colors.border.medium}`
              }}
            >
              <ResponsiveBodyText variant="small" muted>
                Potential Winnings:{' '}
                <span className="text-green-400 font-bold">
                  {Math.floor(betAmount * (cars.find(c => c.id === selectedCar)?.odds || 1))} 💎
                </span>
              </ResponsiveBodyText>
            </div>
          )}
        </div>

        {/* Mobile Helper */}
        {isMobile && (
          <ResponsiveBodyText variant="small" muted align="center" className="mt-4">
            Tap cars to select • Tap Start to race!
          </ResponsiveBodyText>
        )}
      </div>
    </ResponsiveCard>
  );
}