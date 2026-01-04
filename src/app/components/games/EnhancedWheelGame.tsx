/**
 * 🎡 ENHANCED WHEEL OF FORTUNE GAME
 * Fully responsive, touch-optimized, Chamet-style
 */

import { useState } from 'react';
import { motion } from 'motion/react';
import { useResponsive } from '../../hooks/useResponsive';
import { useColors } from '../../hooks/useColors';
import { ResponsiveCard, ResponsiveGrid } from '../responsive/ResponsiveAdminWrapper';
import { ResponsiveHeading, ResponsiveBodyText } from '../typography/ResponsiveText';
import { Button } from '../ui/button';
import { toast } from 'sonner';
import { Sparkles, Gem } from 'lucide-react';

export function EnhancedWheelGame() {
  const { isMobile, viewport } = useResponsive();
  const colors = useColors();
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [betAmount, setBetAmount] = useState(100);

  // Adapt wheel size to device - SMALLER for mobile
  const wheelSize = isMobile 
    ? Math.min(viewport.width - 100, 240)  // Reduced from 280 to 240 for better fit
    : 400;  // Reduced from 450 to 400 for desktop

  const prizes = [
    { label: '💎 100', color: '#9333ea', value: 100 },
    { label: '💎 500', color: '#ec4899', value: 500 },
    { label: '💎 1000', color: '#a855f7', value: 1000 },
    { label: '🎁 Gift', color: '#f472b6', value: 0 },
    { label: '💎 250', color: '#c084fc', value: 250 },
    { label: '🚀 Boost', color: '#e879f9', value: 0 },
    { label: '💎 750', color: '#d946ef', value: 750 },
    { label: '⭐ VIP', color: '#db2777', value: 0 }
  ];

  const spinWheel = () => {
    if (spinning) return;
    
    setSpinning(true);
    
    // Calculate final rotation (5-8 full spins + random position)
    const spins = 5 + Math.random() * 3;
    const finalAngle = Math.random() * 360;
    const finalRotation = rotation + (spins * 360) + finalAngle;
    
    setRotation(finalRotation);
    
    setTimeout(() => {
      setSpinning(false);
      
      // Calculate winner based on final angle
      const normalizedAngle = finalRotation % 360;
      const segmentAngle = 360 / prizes.length;
      const winnerIndex = Math.floor(normalizedAngle / segmentAngle);
      const winner = prizes[winnerIndex];
      
      if (winner.value > 0) {
        toast.success(`🎉 You won ${winner.label}!`, {
          description: `Congratulations! You've earned ${winner.value} Sapphires!`
        });
      } else {
        toast.success(`🎁 You won ${winner.label}!`, {
          description: 'Check your rewards!'
        });
      }
    }, 4000);
  };

  return (
    <ResponsiveCard noPadding>
      <div 
        className={`${isMobile ? 'p-4' : 'p-8'} flex flex-col items-center`}
        style={{ background: colors.background.primary }}
      >
        {/* Title */}
        <div className="text-center mb-6">
          <ResponsiveHeading level={isMobile ? 3 : 2} gradient glow>
            🎡 Wheel of Fortune
          </ResponsiveHeading>
          <ResponsiveBodyText muted className="mt-2">
            Spin the wheel and win amazing prizes!
          </ResponsiveBodyText>
        </div>

        {/* Wheel Container */}
        <div 
          className="relative mb-8"
          style={{ width: wheelSize, height: wheelSize }}
        >
          {/* Pointer Arrow */}
          <div 
            className="absolute top-0 left-1/2 -translate-x-1/2 z-20"
            style={{
              width: 0,
              height: 0,
              borderLeft: '20px solid transparent',
              borderRight: '20px solid transparent',
              borderTop: '40px solid #ef4444',
              filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.5))'
            }}
          />

          {/* Wheel */}
          <motion.div
            className="w-full h-full rounded-full relative overflow-hidden"
            style={{
              boxShadow: '0 20px 60px rgba(0,0,0,0.5), inset 0 0 40px rgba(255,255,255,0.1)',
              border: `4px solid ${colors.primary[500]}`
            }}
            animate={{ rotate: rotation }}
            transition={{ 
              duration: 4, 
              ease: [0.25, 0.1, 0.25, 1]
            }}
          >
            {/* Wheel Segments */}
            {prizes.map((prize, index) => {
              const angle = (360 / prizes.length) * index;
              const segmentAngle = 360 / prizes.length;
              
              return (
                <div
                  key={index}
                  className="absolute w-full h-full"
                  style={{
                    transform: `rotate(${angle}deg)`,
                    transformOrigin: 'center center'
                  }}
                >
                  <div
                    className="absolute top-0 left-1/2 w-1/2 h-1/2 origin-bottom-left flex items-start justify-center pt-8"
                    style={{
                      background: prize.color,
                      clipPath: `polygon(0% 0%, 100% 0%, 50% 100%)`,
                      transform: `translateX(-50%)`
                    }}
                  >
                    <span 
                      className={`font-bold text-white ${isMobile ? 'text-sm' : 'text-lg'}`}
                      style={{ 
                        transform: `rotate(${segmentAngle / 2}deg)`,
                        textShadow: '0 2px 4px rgba(0,0,0,0.5)',
                        display: 'block',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {prize.label}
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Center Circle */}
            <div 
              className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center ${isMobile ? 'w-16 h-16' : 'w-20 h-20'}`}
              style={{
                background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                boxShadow: '0 4px 16px rgba(251, 191, 36, 0.6), inset 0 2px 8px rgba(255,255,255,0.3)'
              }}
            >
              <Gem className={`${isMobile ? 'w-8 h-8' : 'w-10 h-10'} text-white`} />
            </div>
          </motion.div>
        </div>

        {/* Bet Controls */}
        <div className="w-full max-w-md space-y-4">
          {/* Bet Amount Selection */}
          <div>
            <ResponsiveBodyText variant="small" muted className="mb-2">
              Select Bet Amount
            </ResponsiveBodyText>
            <ResponsiveGrid cols={4} gap="sm">
              {[10, 50, 100, 500].map((amount) => (
                <button
                  key={amount}
                  onClick={() => setBetAmount(amount)}
                  disabled={spinning}
                  className={`
                    py-3 rounded-lg font-semibold transition-all
                    ${betAmount === amount
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white scale-105'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    }
                    ${spinning ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                  `}
                >
                  {amount} 💎
                </button>
              ))}
            </ResponsiveGrid>
          </div>

          {/* Spin Button */}
          <Button
            onClick={spinWheel}
            disabled={spinning}
            className={`
              w-full h-14 text-lg font-bold
              bg-gradient-to-r from-purple-600 to-pink-600 
              hover:from-purple-700 hover:to-pink-700
              disabled:opacity-50 disabled:cursor-not-allowed
              transition-all transform active:scale-95
              ${spinning ? 'animate-pulse' : ''}
            `}
          >
            {spinning ? (
              <>
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  className="mr-2"
                >
                  🎡
                </motion.div>
                Spinning...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5 mr-2" />
                Spin the Wheel!
              </>
            )}
          </Button>

          {/* Current Bet Display */}
          {!spinning && (
            <div 
              className="text-center py-3 rounded-lg"
              style={{
                background: colors.surface.elevated,
                border: `1px solid ${colors.border.medium}`
              }}
            >
              <ResponsiveBodyText variant="small" muted>
                Betting: <span className="text-purple-400 font-bold">{betAmount} 💎</span>
              </ResponsiveBodyText>
            </div>
          )}
        </div>

        {/* Mobile Helper */}
        {isMobile && (
          <ResponsiveBodyText variant="small" muted align="center" className="mt-4">
            Tap to select bet • Tap button to spin!
          </ResponsiveBodyText>
        )}
      </div>
    </ResponsiveCard>
  );
}