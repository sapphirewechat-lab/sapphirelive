import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import {
  Coins, Diamond, Trophy, Flame, Zap, TrendingUp, Users,
  Play, RotateCcw, ArrowUp, ArrowDown, Minus, Circle, Square,
  Triangle, Star, Heart, Sparkles
} from 'lucide-react';
import { toast } from 'sonner';

// Color Prediction Game
export function ColorPredictionGame({ onBet }: { onBet: (amount: number, prediction: string) => void }) {
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  const [betAmount, setBetAmount] = useState(100);
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [history, setHistory] = useState<string[]>(['red', 'green', 'blue', 'red', 'blue']);

  const colors = [
    { id: 'red', label: 'Red', color: 'from-red-500 to-red-600', multiplier: '2x' },
    { id: 'green', label: 'Green', color: 'from-green-500 to-green-600', multiplier: '10x' },
    { id: 'blue', label: 'Blue', color: 'from-blue-500 to-blue-600', multiplier: '2x' },
  ];

  const handleBet = () => {
    if (!selectedColor) {
      toast.error('Please select a color');
      return;
    }
    setIsSpinning(true);
    
    setTimeout(() => {
      const outcomes = ['red', 'red', 'red', 'green', 'blue', 'blue', 'blue'];
      const newResult = outcomes[Math.floor(Math.random() * outcomes.length)];
      setResult(newResult);
      setHistory([newResult, ...history.slice(0, 9)]);
      setIsSpinning(false);
      
      if (newResult === selectedColor) {
        toast.success(`You won! 🎉 ${newResult === 'green' ? '10x' : '2x'} multiplier`);
      } else {
        toast.error('Better luck next time!');
      }
      onBet(betAmount, selectedColor);
    }, 2000);
  };

  return (
    <div className="space-y-4 md:space-y-6 p-3 md:p-0 bg-gray-900 min-h-screen">
      {/* Result Display */}
      <div className="text-center">
        <motion.div
          className="w-40 h-40 md:w-48 md:h-48 mx-auto rounded-full border-8 border-purple-500/30 flex items-center justify-center relative overflow-hidden bg-gray-900"
          animate={isSpinning ? { rotate: 360 } : {}}
          transition={{ duration: 2, repeat: isSpinning ? Infinity : 0, ease: 'linear' }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-800" />
          {result && !isSpinning && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className={`w-32 h-32 rounded-full bg-gradient-to-br ${colors.find(c => c.id === result)?.color} flex items-center justify-center text-white font-black text-3xl shadow-2xl`}
            >
              {result.toUpperCase()}
            </motion.div>
          )}
          {isSpinning && (
            <Sparkles className="w-24 h-24 text-purple-400 animate-pulse" />
          )}
        </motion.div>
      </div>

      {/* Color Selection */}
      <div className="grid grid-cols-3 gap-4">
        {colors.map((color) => (
          <motion.button
            key={color.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedColor(color.id)}
            className={`p-6 rounded-2xl border-2 transition-all ${
              selectedColor === color.id
                ? 'border-white shadow-2xl shadow-' + color.id + '-500/50'
                : 'border-gray-700 hover:border-gray-600'
            }`}
          >
            <div className={`w-16 h-16 mx-auto mb-3 rounded-xl bg-gradient-to-br ${color.color}`} />
            <p className="text-white font-bold mb-1">{color.label}</p>
            <Badge className="bg-gradient-to-r from-purple-600 to-pink-600">{color.multiplier}</Badge>
          </motion.button>
        ))}
      </div>

      {/* History */}
      <div className="flex items-center gap-2 justify-center">
        <span className="text-gray-400 text-sm font-semibold">History:</span>
        {history.map((h, i) => (
          <div
            key={i}
            className={`w-8 h-8 rounded-full bg-gradient-to-br ${colors.find(c => c.id === h)?.color}`}
          />
        ))}
      </div>

      {/* Bet Amount */}
      <div className="flex items-center justify-center gap-4">
        <Button onClick={() => setBetAmount(Math.max(10, betAmount - 50))} variant="outline">-</Button>
        <div className="text-center">
          <p className="text-2xl font-black text-white">{betAmount}</p>
          <p className="text-xs text-gray-400">Sapphires</p>
        </div>
        <Button onClick={() => setBetAmount(betAmount + 50)} variant="outline">+</Button>
      </div>

      {/* Bet Button */}
      <Button
        onClick={handleBet}
        disabled={isSpinning}
        className="w-full h-16 text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
      >
        {isSpinning ? 'Spinning...' : 'Place Bet'}
      </Button>
    </div>
  );
}

// Coin Flip Game
export function CoinFlipGame({ onBet }: { onBet: (amount: number, prediction: string) => void }) {
  const [selectedSide, setSelectedSide] = useState<'heads' | 'tails' | null>(null);
  const [betAmount, setBetAmount] = useState(100);
  const [isFlipping, setIsFlipping] = useState(false);
  const [result, setResult] = useState<'heads' | 'tails' | null>(null);
  const [flipRotation, setFlipRotation] = useState(0);

  const handleFlip = () => {
    if (!selectedSide) {
      toast.error('Please choose heads or tails');
      return;
    }
    setIsFlipping(true);
    setFlipRotation(0);
    
    const interval = setInterval(() => {
      setFlipRotation(prev => prev + 180);
    }, 100);

    setTimeout(() => {
      clearInterval(interval);
      const newResult = Math.random() < 0.5 ? 'heads' : 'tails';
      setResult(newResult);
      setFlipRotation(newResult === 'heads' ? 0 : 180);
      setIsFlipping(false);
      
      if (newResult === selectedSide) {
        toast.success('You won! 🎉 2x multiplier');
      } else {
        toast.error('Better luck next time!');
      }
      onBet(betAmount, selectedSide);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Coin Display */}
      <div className="flex justify-center">
        <motion.div
          className="w-48 h-48 relative"
          style={{
            transformStyle: 'preserve-3d',
            transform: `rotateY(${flipRotation}deg)`,
          }}
          animate={isFlipping ? { rotateY: flipRotation } : {}}
        >
          {/* Heads Side */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-6xl font-black text-white shadow-2xl border-8 border-yellow-300"
            style={{ backfaceVisibility: 'hidden' }}>
            👑
          </div>
          {/* Tails Side */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center text-6xl font-black text-white shadow-2xl border-8 border-gray-300"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
            🪙
          </div>
        </motion.div>
      </div>

      {/* Selection */}
      <div className="grid grid-cols-2 gap-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setSelectedSide('heads')}
          className={`p-8 rounded-2xl border-2 transition-all ${
            selectedSide === 'heads'
              ? 'border-yellow-500 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 shadow-2xl'
              : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
          }`}
        >
          <div className="text-6xl mb-3">👑</div>
          <p className="text-white font-bold text-xl">Heads</p>
          <Badge className="mt-2 bg-gradient-to-r from-purple-600 to-pink-600">2x</Badge>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setSelectedSide('tails')}
          className={`p-8 rounded-2xl border-2 transition-all ${
            selectedSide === 'tails'
              ? 'border-gray-500 bg-gradient-to-br from-gray-500/20 to-gray-600/20 shadow-2xl'
              : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
          }`}
        >
          <div className="text-6xl mb-3">🪙</div>
          <p className="text-white font-bold text-xl">Tails</p>
          <Badge className="mt-2 bg-gradient-to-r from-purple-600 to-pink-600">2x</Badge>
        </motion.button>
      </div>

      {/* Bet Amount */}
      <div className="flex items-center justify-center gap-4">
        <Button onClick={() => setBetAmount(Math.max(10, betAmount - 50))} variant="outline">-</Button>
        <div className="text-center">
          <p className="text-2xl font-black text-white">{betAmount}</p>
          <p className="text-xs text-gray-400">Sapphires</p>
        </div>
        <Button onClick={() => setBetAmount(betAmount + 50)} variant="outline">+</Button>
      </div>

      {/* Flip Button */}
      <Button
        onClick={handleFlip}
        disabled={isFlipping}
        className="w-full h-16 text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
      >
        {isFlipping ? 'Flipping...' : 'Flip Coin'}
      </Button>
    </div>
  );
}

// Lucky 7 Game
export function Lucky7Game({ onBet }: { onBet: (amount: number, prediction: string) => void }) {
  const [selectedBet, setSelectedBet] = useState<'7up' | '7down' | 'lucky7' | null>(null);
  const [betAmount, setBetAmount] = useState(100);
  const [isRolling, setIsRolling] = useState(false);
  const [dice, setDice] = useState<[number, number]>([1, 1]);
  const [result, setResult] = useState<number | null>(null);

  const bets = [
    { id: '7down', label: '7 Down', subtitle: '2-6', color: 'from-red-500 to-red-600', multiplier: '2x' },
    { id: 'lucky7', label: 'Lucky 7', subtitle: 'Exactly 7', color: 'from-yellow-500 to-orange-500', multiplier: '7x' },
    { id: '7up', label: '7 Up', subtitle: '8-12', color: 'from-green-500 to-green-600', multiplier: '2x' },
  ];

  const handleRoll = () => {
    if (!selectedBet) {
      toast.error('Please select a bet');
      return;
    }
    setIsRolling(true);
    
    const interval = setInterval(() => {
      setDice([
        Math.floor(Math.random() * 6) + 1,
        Math.floor(Math.random() * 6) + 1
      ]);
    }, 100);

    setTimeout(() => {
      clearInterval(interval);
      const dice1 = Math.floor(Math.random() * 6) + 1;
      const dice2 = Math.floor(Math.random() * 6) + 1;
      const sum = dice1 + dice2;
      setDice([dice1, dice2]);
      setResult(sum);
      setIsRolling(false);
      
      const outcome = sum > 7 ? '7up' : sum < 7 ? '7down' : 'lucky7';
      if (outcome === selectedBet) {
        toast.success(`You won! 🎉 ${outcome === 'lucky7' ? '7x' : '2x'} multiplier`);
      } else {
        toast.error('Better luck next time!');
      }
      onBet(betAmount, selectedBet);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Dice Display */}
      <div className="flex justify-center gap-6">
        {dice.map((value, index) => (
          <motion.div
            key={index}
            className="w-32 h-32 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-6xl font-black text-white shadow-2xl border-4 border-white/20"
            animate={isRolling ? { rotate: [0, 360], scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 0.2 }}
          >
            {value}
          </motion.div>
        ))}
      </div>

      {/* Result */}
      {result !== null && !isRolling && (
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center"
        >
          <p className="text-5xl font-black text-white mb-2">{result}</p>
          <p className="text-gray-400 text-lg">
            {result > 7 ? '7 Up!' : result < 7 ? '7 Down!' : '🎉 Lucky 7! 🎉'}
          </p>
        </motion.div>
      )}

      {/* Bet Selection */}
      <div className="grid grid-cols-3 gap-3">
        {bets.map((bet) => (
          <motion.button
            key={bet.id}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedBet(bet.id as any)}
            className={`p-6 rounded-2xl border-2 transition-all ${
              selectedBet === bet.id
                ? 'border-white shadow-2xl'
                : 'border-gray-700 hover:border-gray-600'
            }`}
          >
            <div className={`h-20 rounded-xl bg-gradient-to-br ${bet.color} flex items-center justify-center mb-3`}>
              <span className="text-3xl font-black text-white">{bet.id === 'lucky7' ? '7️⃣' : bet.id === '7up' ? '⬆️' : '⬇️'}</span>
            </div>
            <p className="text-white font-bold">{bet.label}</p>
            <p className="text-gray-400 text-xs mb-2">{bet.subtitle}</p>
            <Badge className="bg-gradient-to-r from-purple-600 to-pink-600">{bet.multiplier}</Badge>
          </motion.button>
        ))}
      </div>

      {/* Bet Amount */}
      <div className="flex items-center justify-center gap-4">
        <Button onClick={() => setBetAmount(Math.max(10, betAmount - 50))} variant="outline">-</Button>
        <div className="text-center">
          <p className="text-2xl font-black text-white">{betAmount}</p>
          <p className="text-xs text-gray-400">Sapphires</p>
        </div>
        <Button onClick={() => setBetAmount(betAmount + 50)} variant="outline">+</Button>
      </div>

      {/* Roll Button */}
      <Button
        onClick={handleRoll}
        disabled={isRolling}
        className="w-full h-16 text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
      >
        {isRolling ? 'Rolling...' : 'Roll Dice'}
      </Button>
    </div>
  );
}

// Dragon Tiger Game
export function DragonTigerGame({ onBet }: { onBet: (amount: number, prediction: string) => void }) {
  const [selectedBet, setSelectedBet] = useState<'dragon' | 'tiger' | 'tie' | null>(null);
  const [betAmount, setBetAmount] = useState(100);
  const [isPlaying, setIsPlaying] = useState(false);
  const [cards, setCards] = useState<{ dragon: number; tiger: number } | null>(null);

  const cardSymbols = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
  
  const handlePlay = () => {
    if (!selectedBet) {
      toast.error('Please select a bet');
      return;
    }
    setIsPlaying(true);
    
    setTimeout(() => {
      const dragonCard = Math.floor(Math.random() * 13) + 1;
      const tigerCard = Math.floor(Math.random() * 13) + 1;
      setCards({ dragon: dragonCard, tiger: tigerCard });
      setIsPlaying(false);
      
      const outcome = dragonCard > tigerCard ? 'dragon' : dragonCard < tigerCard ? 'tiger' : 'tie';
      if (outcome === selectedBet) {
        toast.success(`You won! 🎉 ${outcome === 'tie' ? '11x' : '2x'} multiplier`);
      } else {
        toast.error('Better luck next time!');
      }
      onBet(betAmount, selectedBet);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Cards Display */}
      <div className="grid grid-cols-2 gap-6">
        {/* Dragon */}
        <div className="text-center">
          <p className="text-xl font-bold text-red-400 mb-3">🐉 Dragon</p>
          <motion.div
            className="w-40 h-56 mx-auto rounded-2xl bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center text-white shadow-2xl border-4 border-red-400"
            animate={isPlaying ? { rotateY: [0, 180, 360] } : {}}
            transition={{ duration: 0.5, repeat: isPlaying ? Infinity : 0 }}
          >
            {cards && !isPlaying ? (
              <span className="text-7xl font-black">{cardSymbols[cards.dragon - 1]}</span>
            ) : (
              <span className="text-4xl">🐉</span>
            )}
          </motion.div>
        </div>

        {/* Tiger */}
        <div className="text-center">
          <p className="text-xl font-bold text-orange-400 mb-3">🐯 Tiger</p>
          <motion.div
            className="w-40 h-56 mx-auto rounded-2xl bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center text-white shadow-2xl border-4 border-orange-400"
            animate={isPlaying ? { rotateY: [0, 180, 360] } : {}}
            transition={{ duration: 0.5, repeat: isPlaying ? Infinity : 0 }}
          >
            {cards && !isPlaying ? (
              <span className="text-7xl font-black">{cardSymbols[cards.tiger - 1]}</span>
            ) : (
              <span className="text-4xl">🐯</span>
            )}
          </motion.div>
        </div>
      </div>

      {/* Bet Selection */}
      <div className="grid grid-cols-3 gap-3">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setSelectedBet('dragon')}
          className={`p-6 rounded-2xl border-2 transition-all ${
            selectedBet === 'dragon'
              ? 'border-red-500 bg-gradient-to-br from-red-500/20 to-red-600/20 shadow-2xl'
              : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
          }`}
        >
          <div className="text-4xl mb-2">🐉</div>
          <p className="text-white font-bold">Dragon</p>
          <Badge className="mt-2 bg-gradient-to-r from-red-500 to-red-600">2x</Badge>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setSelectedBet('tie')}
          className={`p-6 rounded-2xl border-2 transition-all ${
            selectedBet === 'tie'
              ? 'border-yellow-500 bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 shadow-2xl'
              : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
          }`}
        >
          <div className="text-4xl mb-2">🤝</div>
          <p className="text-white font-bold">Tie</p>
          <Badge className="mt-2 bg-gradient-to-r from-yellow-500 to-orange-600">11x</Badge>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setSelectedBet('tiger')}
          className={`p-6 rounded-2xl border-2 transition-all ${
            selectedBet === 'tiger'
              ? 'border-orange-500 bg-gradient-to-br from-orange-500/20 to-orange-600/20 shadow-2xl'
              : 'border-gray-700 bg-gray-800/50 hover:border-gray-600'
          }`}
        >
          <div className="text-4xl mb-2">🐯</div>
          <p className="text-white font-bold">Tiger</p>
          <Badge className="mt-2 bg-gradient-to-r from-orange-500 to-orange-600">2x</Badge>
        </motion.button>
      </div>

      {/* Bet Amount */}
      <div className="flex items-center justify-center gap-4">
        <Button onClick={() => setBetAmount(Math.max(10, betAmount - 50))} variant="outline">-</Button>
        <div className="text-center">
          <p className="text-2xl font-black text-white">{betAmount}</p>
          <p className="text-xs text-gray-400">Diamonds</p>
        </div>
        <Button onClick={() => setBetAmount(betAmount + 50)} variant="outline">+</Button>
      </div>

      {/* Play Button */}
      <Button
        onClick={handlePlay}
        disabled={isPlaying}
        className="w-full h-16 text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
      >
        {isPlaying ? 'Drawing Cards...' : 'Play Round'}
      </Button>
    </div>
  );
}

// Mines Game
export function MinesGame({ onBet }: { onBet: (amount: number, prediction: string) => void }) {
  const [grid, setGrid] = useState<Array<{ revealed: boolean; isMine: boolean; isGem: boolean }>>([]);
  const [betAmount, setBetAmount] = useState(100);
  const [gameActive, setGameActive] = useState(false);
  const [gemsCollected, setGemsCollected] = useState(0);
  const [multiplier, setMultiplier] = useState(1.0);

  useEffect(() => {
    initializeGrid();
  }, []);

  const initializeGrid = () => {
    const newGrid = Array(25).fill(null).map(() => ({
      revealed: false,
      isMine: false,
      isGem: false,
    }));
    
    // Place 5 random mines
    const minePositions: number[] = [];
    while (minePositions.length < 5) {
      const pos = Math.floor(Math.random() * 25);
      if (!minePositions.includes(pos)) {
        minePositions.push(pos);
        newGrid[pos].isMine = true;
      }
    }
    
    // Rest are gems
    newGrid.forEach((cell, i) => {
      if (!cell.isMine) cell.isGem = true;
    });
    
    setGrid(newGrid);
    setGemsCollected(0);
    setMultiplier(1.0);
  };

  const startGame = () => {
    initializeGrid();
    setGameActive(true);
    onBet(betAmount, 'start');
  };

  const revealCell = (index: number) => {
    if (!gameActive || grid[index].revealed) return;
    
    const newGrid = [...grid];
    newGrid[index].revealed = true;
    setGrid(newGrid);
    
    if (newGrid[index].isMine) {
      // Hit a mine - game over
      toast.error('💥 Mine hit! Game Over!');
      setGameActive(false);
      // Reveal all mines
      newGrid.forEach(cell => {
        if (cell.isMine) cell.revealed = true;
      });
      setGrid(newGrid);
    } else {
      // Found a gem
      const newGems = gemsCollected + 1;
      setGemsCollected(newGems);
      setMultiplier(1.0 + (newGems * 0.3));
      toast.success(`💎 Gem found! ${(1.0 + (newGems * 0.3)).toFixed(2)}x multiplier`);
    }
  };

  const cashOut = () => {
    if (!gameActive) return;
    setGameActive(false);
    toast.success(`Cashed out! Won ${(betAmount * multiplier).toFixed(0)} diamonds 🎉`);
  };

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-purple-900/50 to-purple-800/50 border-purple-500/30">
          <CardContent className="p-4 text-center">
            <p className="text-gray-400 text-xs mb-1">Gems Found</p>
            <p className="text-2xl font-black text-purple-400">{gemsCollected}</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-green-900/50 to-green-800/50 border-green-500/30">
          <CardContent className="p-4 text-center">
            <p className="text-gray-400 text-xs mb-1">Multiplier</p>
            <p className="text-2xl font-black text-green-400">{multiplier.toFixed(2)}x</p>
          </CardContent>
        </Card>
        <Card className="bg-gradient-to-br from-yellow-900/50 to-yellow-800/50 border-yellow-500/30">
          <CardContent className="p-4 text-center">
            <p className="text-gray-400 text-xs mb-1">Potential Win</p>
            <p className="text-2xl font-black text-yellow-400">{(betAmount * multiplier).toFixed(0)}</p>
          </CardContent>
        </Card>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-5 gap-2">
        {grid.map((cell, index) => (
          <motion.button
            key={index}
            whileHover={!cell.revealed && gameActive ? { scale: 1.1 } : {}}
            whileTap={!cell.revealed && gameActive ? { scale: 0.9 } : {}}
            onClick={() => revealCell(index)}
            disabled={!gameActive || cell.revealed}
            className={`aspect-square rounded-xl border-2 flex items-center justify-center text-3xl transition-all ${
              !cell.revealed
                ? 'bg-gradient-to-br from-gray-700 to-gray-800 border-gray-600 hover:border-purple-500 cursor-pointer'
                : cell.isMine
                ? 'bg-gradient-to-br from-red-600 to-red-700 border-red-500'
                : 'bg-gradient-to-br from-green-600 to-green-700 border-green-500'
            }`}
          >
            {cell.revealed && (cell.isMine ? '💣' : '💎')}
          </motion.button>
        ))}
      </div>

      {/* Controls */}
      <div className="space-y-3">
        {!gameActive && (
          <div className="flex items-center justify-center gap-4 mb-3">
            <Button onClick={() => setBetAmount(Math.max(10, betAmount - 50))} variant="outline">-</Button>
            <div className="text-center">
              <p className="text-2xl font-black text-white">{betAmount}</p>
              <p className="text-xs text-gray-400">Bet Amount</p>
            </div>
            <Button onClick={() => setBetAmount(betAmount + 50)} variant="outline">+</Button>
          </div>
        )}

        {gameActive ? (
          <Button
            onClick={cashOut}
            className="w-full h-16 text-xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
          >
            Cash Out - {(betAmount * multiplier).toFixed(0)} Diamonds
          </Button>
        ) : (
          <Button
            onClick={startGame}
            className="w-full h-16 text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
          >
            Start Game - {betAmount} Diamonds
          </Button>
        )}
      </div>
    </div>
  );
}

// Card Hi-Lo Game
export function CardHiLoGame({ onBet }: { onBet: (amount: number, prediction: string) => void }) {
  const [currentCard, setCurrentCard] = useState(7);
  const [nextCard, setNextCard] = useState<number | null>(null);
  const [selectedBet, setSelectedBet] = useState<'higher' | 'lower' | null>(null);
  const [betAmount, setBetAmount] = useState(100);
  const [isPlaying, setIsPlaying] = useState(false);
  const [streak, setStreak] = useState(0);

  const cardSymbols = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

  const handleGuess = (guess: 'higher' | 'lower') => {
    setSelectedBet(guess);
    setIsPlaying(true);
    
    setTimeout(() => {
      const next = Math.floor(Math.random() * 13) + 1;
      setNextCard(next);
      setIsPlaying(false);
      
      const isCorrect = (guess === 'higher' && next > currentCard) || (guess === 'lower' && next < currentCard);
      
      if (isCorrect) {
        setStreak(streak + 1);
        toast.success(`Correct! 🎉 Streak: ${streak + 1}`);
        setTimeout(() => {
          setCurrentCard(next);
          setNextCard(null);
          setSelectedBet(null);
        }, 1500);
      } else {
        toast.error('Wrong guess! Starting over...');
        setStreak(0);
        setTimeout(() => {
          setCurrentCard(Math.floor(Math.random() * 13) + 1);
          setNextCard(null);
          setSelectedBet(null);
        }, 1500);
      }
      onBet(betAmount, guess);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Streak Display */}
      <div className="text-center">
        <p className="text-gray-400 text-sm mb-1">Win Streak</p>
        <p className="text-5xl font-black bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          {streak}
        </p>
      </div>

      {/* Cards */}
      <div className="flex justify-center items-center gap-6">
        {/* Current Card */}
        <motion.div
          className="w-48 h-64 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-white shadow-2xl border-4 border-white/20"
          animate={isPlaying ? { rotateY: [0, 180, 360] } : {}}
        >
          <span className="text-8xl font-black">{cardSymbols[currentCard - 1]}</span>
        </motion.div>

        {/* Next Card */}
        {nextCard !== null && (
          <motion.div
            initial={{ scale: 0, rotateY: 180 }}
            animate={{ scale: 1, rotateY: 0 }}
            className="w-48 h-64 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center text-white shadow-2xl border-4 border-white/20"
          >
            <span className="text-8xl font-black">{cardSymbols[nextCard - 1]}</span>
          </motion.div>
        )}
      </div>

      {/* Controls */}
      <div className="grid grid-cols-2 gap-4">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => handleGuess('higher')}
          disabled={isPlaying}
          className="p-8 rounded-2xl border-2 border-green-500 bg-gradient-to-br from-green-500/20 to-green-600/20 hover:from-green-500/30 hover:to-green-600/30 transition-all disabled:opacity-50"
        >
          <ArrowUp className="w-12 h-12 mx-auto mb-3 text-green-400" />
          <p className="text-white font-bold text-xl">Higher</p>
          <Badge className="mt-2 bg-gradient-to-r from-green-500 to-green-600">2x</Badge>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => handleGuess('lower')}
          disabled={isPlaying}
          className="p-8 rounded-2xl border-2 border-red-500 bg-gradient-to-br from-red-500/20 to-red-600/20 hover:from-red-500/30 hover:to-red-600/30 transition-all disabled:opacity-50"
        >
          <ArrowDown className="w-12 h-12 mx-auto mb-3 text-red-400" />
          <p className="text-white font-bold text-xl">Lower</p>
          <Badge className="mt-2 bg-gradient-to-r from-red-500 to-red-600">2x</Badge>
        </motion.button>
      </div>

      {/* Bet Amount */}
      <div className="flex items-center justify-center gap-4">
        <Button onClick={() => setBetAmount(Math.max(10, betAmount - 50))} variant="outline">-</Button>
        <div className="text-center">
          <p className="text-2xl font-black text-white">{betAmount}</p>
          <p className="text-xs text-gray-400">Per Round</p>
        </div>
        <Button onClick={() => setBetAmount(betAmount + 50)} variant="outline">+</Button>
      </div>
    </div>
  );
}