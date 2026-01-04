import { ScrollArea } from '../ui/scroll-area';
import { Button } from '../ui/button';
import { useSapphires } from '../../contexts/SapphiresContext';
import { projectId, publicAnonKey } from '../../../lib/supabase';
import { toast } from 'sonner';

interface GiftItem {
  id: string;
  name: string;
  cost: number;
  icon: string;
}

interface GiftPanelProps {
  recipientId: string;
  recipientName: string;
  context: 'call' | 'stream' | 'chat';
  contextId?: string;
  onGiftSent?: (gift: GiftItem) => void;
}

export const GiftPanel: React.FC<GiftPanelProps> = ({
  recipientId,
  recipientName,
  context,
  contextId,
  onGiftSent
}) => {
  const [gifts, setGifts] = useState<GiftItem[]>([]);
  const [selectedGift, setSelectedGift] = useState<GiftItem | null>(null);
  const [sending, setSending] = useState(false);
  const [showAnimation, setShowAnimation] = useState(false);
  const { balance, refreshBalance, deductSapphires } = useSapphires();

  useEffect(() => {
    fetchGiftCatalog();
  }, []);

  const fetchGiftCatalog = async () => {
    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/gifts/catalog`,
        {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`
          }
        }
      );

      const data = await response.json();
      if (data.success) {
        const giftArray = Object.values(data.gifts) as GiftItem[];
        setGifts(giftArray);
      }
    } catch (error) {
      console.error('Error fetching gift catalog:', error);
    }
  };

  const sendGift = async (gift: GiftItem) => {
    if (balance < gift.cost) {
      toast.error('Insufficient Sapphires', {
        description: `You need ${gift.cost} 💎 to send this gift`
      });
      return;
    }

    setSending(true);
    setSelectedGift(gift);

    try {
      const session = JSON.parse(localStorage.getItem('sapphire_session') || '{}');
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-144dce42/gifts/send`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session.access_token || publicAnonKey}`
          },
          body: JSON.stringify({
            recipientId,
            giftId: gift.id,
            context,
            contextId
          })
        }
      );

      const data = await response.json();

      if (data.success) {
        // Optimistically update balance
        deductSapphires(gift.cost);
        
        // Show animation
        setShowAnimation(true);
        setTimeout(() => setShowAnimation(false), 3000);

        toast.success(`Sent ${gift.icon} ${gift.name}!`, {
          description: `${recipientName} received your gift`
        });

        onGiftSent?.(gift);
        await refreshBalance();
      } else {
        toast.error('Failed to send gift', {
          description: data.error || 'Please try again'
        });
      }
    } catch (error) {
      console.error('Error sending gift:', error);
      toast.error('Failed to send gift');
    } finally {
      setSending(false);
      setSelectedGift(null);
    }
  };

  return (
    <>
      {/* Gift Panel */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
              <Gift className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-lg">Send a Gift</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                to {recipientName}
              </p>
            </div>
          </div>

          <div className="text-right">
            <div className="text-sm text-gray-600 dark:text-gray-400">Your Balance</div>
            <div className="font-bold text-lg flex items-center gap-1">
              {balance.toLocaleString()} <Sparkles className="w-4 h-4 text-purple-600" />
            </div>
          </div>
        </div>

        {/* Gift Grid */}
        <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
          {gifts.map((gift) => {
            const canAfford = balance >= gift.cost;
            const isSelected = selectedGift?.id === gift.id && sending;

            return (
              <motion.button
                key={gift.id}
                whileHover={canAfford ? { scale: 1.05 } : {}}
                whileTap={canAfford ? { scale: 0.95 } : {}}
                onClick={() => canAfford && sendGift(gift)}
                disabled={!canAfford || sending}
                className={`relative p-4 rounded-xl transition-all ${
                  canAfford
                    ? 'bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 hover:shadow-lg cursor-pointer'
                    : 'bg-gray-100 dark:bg-gray-700 opacity-50 cursor-not-allowed'
                }`}
              >
                {isSelected && (
                  <div className="absolute inset-0 flex items-center justify-center bg-white/80 dark:bg-gray-800/80 rounded-xl">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      className="w-6 h-6 border-2 border-purple-600 border-t-transparent rounded-full"
                    />
                  </div>
                )}

                <div className="text-4xl mb-2">{gift.icon}</div>
                <div className="font-semibold text-sm mb-1">{gift.name}</div>
                <div className={`text-xs font-bold ${canAfford ? 'text-purple-600' : 'text-gray-400'}`}>
                  {gift.cost} 💎
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
          <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
            💡 Gifts show appreciation and support your favorite influencers
          </p>
        </div>
      </div>

      {/* Gift Animation Overlay */}
      <AnimatePresence>
        {showAnimation && selectedGift && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 pointer-events-none flex items-center justify-center z-50"
          >
            {/* Multiple gift icons flying */}
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                initial={{
                  x: 0,
                  y: 0,
                  scale: 0,
                  opacity: 1
                }}
                animate={{
                  x: Math.cos((i / 12) * Math.PI * 2) * 300,
                  y: Math.sin((i / 12) * Math.PI * 2) * 300,
                  scale: [0, 2, 0],
                  opacity: [1, 1, 0]
                }}
                transition={{
                  duration: 2,
                  delay: i * 0.1,
                  ease: "easeOut"
                }}
                className="absolute text-6xl"
              >
                {selectedGift.icon}
              </motion.div>
            ))}

            {/* Center gift with glow */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ 
                scale: [0, 1.5, 1],
                rotate: [0, 360]
              }}
              transition={{ duration: 1 }}
              className="relative"
            >
              <motion.div
                animate={{
                  boxShadow: [
                    '0 0 20px rgba(168, 85, 247, 0.5)',
                    '0 0 60px rgba(236, 72, 153, 0.8)',
                    '0 0 20px rgba(168, 85, 247, 0.5)',
                  ]
                }}
                transition={{ duration: 1, repeat: Infinity }}
                className="text-9xl bg-white dark:bg-gray-800 rounded-full p-8"
              >
                {selectedGift.icon}
              </motion.div>
            </motion.div>

            {/* Text */}
            <motion.div
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="absolute bottom-1/4 text-center"
            >
              <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                {selectedGift.name} Sent!
              </div>
              <div className="text-2xl text-gray-600 dark:text-gray-400">
                to {recipientName}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};