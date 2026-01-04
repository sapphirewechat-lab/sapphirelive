import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Switch } from './ui/switch';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { 
  Languages, 
  Sparkles, 
  CheckCircle2, 
  Volume2, 
  MessageSquare,
  Video,
  Zap,
  Globe
} from 'lucide-react';
import { useTranslation } from '../contexts/TranslationContext';
import { toast } from 'sonner';

export function TranslationSettings() {
  const {
    isEnabled,
    sourceLanguage,
    targetLanguage,
    availableLanguages,
    toggleTranslation,
    setSourceLanguage,
    setTargetLanguage,
    translateInRealTime,
    setTranslateInRealTime,
  } = useTranslation();

  const [voiceTranslation, setVoiceTranslation] = useState(true);
  const [autoDetect, setAutoDetect] = useState(true);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Languages className="w-6 h-6 text-blue-600" />
          AI Language Translation
        </h2>
        <p className="text-gray-600">
          Communicate seamlessly across languages with AI-powered translation
        </p>
      </div>

      {/* Free Translation Banner */}
      <Card className="bg-gradient-to-r from-blue-500 to-purple-600 text-white border-0">
        <CardContent className="pt-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-lg mb-1">FREE for All Users!</h3>
              <p className="text-blue-50 text-sm mb-3">
                Enjoy unlimited AI-powered translation for text chat and voice calls at no extra cost.
                Break language barriers and connect with agents worldwide!
              </p>
              <div className="flex gap-2 flex-wrap">
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                  <MessageSquare className="w-3 h-3 mr-1" />
                  Text Chat Translation
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                  <Video className="w-3 h-3 mr-1" />
                  Live Call Translation
                </Badge>
                <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                  <Globe className="w-3 h-3 mr-1" />
                  20+ Languages
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Enable Translation */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Enable AI Translation</span>
            <Switch
              checked={isEnabled}
              onCheckedChange={toggleTranslation}
            />
          </CardTitle>
          <CardDescription>
            Automatically translate messages and voice calls in real-time
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Language Settings */}
      {isEnabled && (
        <>
          <Card>
            <CardHeader>
              <CardTitle>Language Preferences</CardTitle>
              <CardDescription>
                Select your preferred languages for translation
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Auto Detect */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <Label className="font-medium">Auto-Detect Language</Label>
                  <p className="text-sm text-gray-600">
                    Automatically detect the language of incoming messages
                  </p>
                </div>
                <Switch
                  checked={autoDetect}
                  onCheckedChange={setAutoDetect}
                />
              </div>

              {/* Source Language */}
              {!autoDetect && (
                <div className="space-y-2">
                  <Label>Translate From</Label>
                  <Select value={sourceLanguage} onValueChange={setSourceLanguage}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {availableLanguages.map((lang) => (
                        <SelectItem key={lang.code} value={lang.code}>
                          <div className="flex items-center gap-2">
                            <span>{lang.flag}</span>
                            <span>{lang.name}</span>
                            <span className="text-gray-500 text-sm">({lang.nativeName})</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Target Language */}
              <div className="space-y-2">
                <Label>Translate To (Your Language)</Label>
                <Select value={targetLanguage} onValueChange={setTargetLanguage}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {availableLanguages.map((lang) => (
                      <SelectItem key={lang.code} value={lang.code}>
                        <div className="flex items-center gap-2">
                          <span>{lang.flag}</span>
                          <span>{lang.name}</span>
                          <span className="text-gray-500 text-sm">({lang.nativeName})</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Translation Features */}
          <Card>
            <CardHeader>
              <CardTitle>Translation Features</CardTitle>
              <CardDescription>
                Customize how translation works for you
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Real-time Translation */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Zap className="w-4 h-4 text-yellow-600" />
                    <Label className="font-medium">Real-Time Translation</Label>
                  </div>
                  <p className="text-sm text-gray-600">
                    Translate messages instantly as you type
                  </p>
                </div>
                <Switch
                  checked={translateInRealTime}
                  onCheckedChange={setTranslateInRealTime}
                />
              </div>

              {/* Voice Translation */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Volume2 className="w-4 h-4 text-blue-600" />
                    <Label className="font-medium">Voice Call Translation</Label>
                  </div>
                  <p className="text-sm text-gray-600">
                    Enable real-time voice translation during video/audio calls
                  </p>
                </div>
                <Switch
                  checked={voiceTranslation}
                  onCheckedChange={setVoiceTranslation}
                />
              </div>

              {/* Show Original */}
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <Label className="font-medium">Show Original Text</Label>
                  <p className="text-sm text-gray-600">
                    Display both original and translated messages
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>

          {/* Supported Languages */}
          <Card>
            <CardHeader>
              <CardTitle>Supported Languages</CardTitle>
              <CardDescription>
                We support 20+ languages for seamless global communication
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {availableLanguages.map((lang) => (
                  <div
                    key={lang.code}
                    className="flex items-center gap-2 p-2 rounded-lg hover:bg-gray-50 cursor-pointer"
                    onClick={() => setTargetLanguage(lang.code)}
                  >
                    <span className="text-2xl">{lang.flag}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm truncate">{lang.name}</p>
                      <p className="text-xs text-gray-500 truncate">{lang.nativeName}</p>
                    </div>
                    {lang.code === targetLanguage && (
                      <CheckCircle2 className="w-4 h-4 text-green-600 flex-shrink-0" />
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Test Translation */}
          <Card className="border-dashed">
            <CardContent className="pt-6">
              <div className="text-center space-y-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
                  <MessageSquare className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-medium">Test Translation</h3>
                <p className="text-sm text-gray-600">
                  Start a conversation to see AI translation in action
                </p>
                <Button
                  onClick={() => {
                    toast.success('Translation is ready!', {
                      description: `Translating from ${availableLanguages.find(l => l.code === sourceLanguage)?.name} to ${availableLanguages.find(l => l.code === targetLanguage)?.name}`,
                    });
                  }}
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  Test Now
                </Button>
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
