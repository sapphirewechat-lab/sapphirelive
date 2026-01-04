import { motion, AnimatePresence } from 'motion/react';
import { X, Camera, Radio, Zap, Flame } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';

interface CreateContentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCamera: () => void;
  onGoLive: () => void;
}

export function CreateContentModal({ isOpen, onClose, onCamera, onGoLive }: CreateContentModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-end md:items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 100, scale: 0.9 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 100, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <Card className="bg-gray-900 border-purple-500/30 overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-white">Create Content</h2>
                  <button
                    onClick={onClose}
                    className="w-8 h-8 bg-gray-800 hover:bg-gray-700 rounded-full flex items-center justify-center transition-all"
                  >
                    <X className="w-4 h-4 text-white" />
                  </button>
                </div>

                <div className="space-y-3">
                  {/* Send Daily Streak - Camera */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      onClick={onCamera}
                      className="w-full h-20 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white border-2 border-purple-400/50 relative overflow-hidden group"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-400/0 via-white/20 to-purple-400/0 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
                      <div className="flex items-center gap-4 relative z-10">
                        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                          <Camera className="w-6 h-6" />
                        </div>
                        <div className="text-left">
                          <div className="font-bold text-lg flex items-center gap-2">
                            Send Daily Streak
                            <Flame className="w-5 h-5 text-orange-400" />
                          </div>
                          <div className="text-xs text-purple-100">Capture and share moments</div>
                        </div>
                      </div>
                    </Button>
                  </motion.div>

                  {/* Go Live */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      onClick={onGoLive}
                      className="w-full h-20 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white border-2 border-red-400/50 relative overflow-hidden group"
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-red-400/0 via-white/20 to-red-400/0 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
                      <div className="flex items-center gap-4 relative z-10">
                        <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center relative">
                          <Radio className="w-6 h-6" />
                          <motion.div
                            className="absolute inset-0 rounded-full border-2 border-white/50"
                            animate={{
                              scale: [1, 1.5, 1],
                              opacity: [0.8, 0, 0.8],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }}
                          />
                        </div>
                        <div className="text-left">
                          <div className="font-bold text-lg flex items-center gap-2">
                            Go Live
                            <Zap className="w-5 h-5 text-yellow-300" />
                          </div>
                          <div className="text-xs text-red-100">Start streaming for users</div>
                        </div>
                      </div>
                    </Button>
                  </motion.div>
                </div>

                <p className="text-center text-xs text-gray-400 mt-4">
                  Share your moments or go live to connect with users
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
