import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Video, Mic, Image, MapPin, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

type PermissionStatus = 'granted' | 'denied' | 'prompt' | 'checking';

interface PermissionState {
  camera: PermissionStatus;
  microphone: PermissionStatus;
  location: PermissionStatus;
  storage: PermissionStatus;
}

interface PermissionsManagerProps {
  onAllGranted: () => void;
  autoRequest?: boolean;
}

export function PermissionsManager({ onAllGranted, autoRequest = false }: PermissionsManagerProps) {
  const [permissions, setPermissions] = useState<PermissionState>({
    camera: 'checking',
    microphone: 'checking',
    location: 'checking',
    storage: 'checking',
  });

  const checkPermissions = async () => {
    try {
      // Check camera permission
      const cameraStatus = await navigator.permissions.query({ name: 'camera' as PermissionName });
      setPermissions(prev => ({ ...prev, camera: cameraStatus.state as PermissionStatus }));

      // Check microphone permission
      const micStatus = await navigator.permissions.query({ name: 'microphone' as PermissionName });
      setPermissions(prev => ({ ...prev, microphone: micStatus.state as PermissionStatus }));

      // Check location permission
      const locationStatus = await navigator.permissions.query({ name: 'geolocation' as PermissionName });
      setPermissions(prev => ({ ...prev, location: locationStatus.state as PermissionStatus }));

      // Storage/gallery access doesn't have a direct permission API
      setPermissions(prev => ({ ...prev, storage: 'granted' }));
    } catch (error) {
      console.error('Error checking permissions:', error);
      // If permission API not available, set to prompt
      setPermissions({
        camera: 'prompt',
        microphone: 'prompt',
        location: 'prompt',
        storage: 'granted',
      });
    }
  };

  useEffect(() => {
    checkPermissions();
  }, []);

  useEffect(() => {
    if (autoRequest && 
        permissions.camera === 'prompt' && 
        permissions.microphone === 'prompt') {
      requestAllPermissions();
    }
  }, [autoRequest, permissions]);

  useEffect(() => {
    // Check if all critical permissions are granted
    if (permissions.camera === 'granted' && 
        permissions.microphone === 'granted' && 
        permissions.location === 'granted') {
      onAllGranted();
    }
  }, [permissions, onAllGranted]);

  const requestCameraPermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      stream.getTracks().forEach(track => track.stop());
      setPermissions(prev => ({ ...prev, camera: 'granted' }));
      toast.success('Camera access granted');
    } catch (error) {
      setPermissions(prev => ({ ...prev, camera: 'denied' }));
      toast.error('Camera access denied');
    }
  };

  const requestMicrophonePermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach(track => track.stop());
      setPermissions(prev => ({ ...prev, microphone: 'granted' }));
      toast.success('Microphone access granted');
    } catch (error) {
      setPermissions(prev => ({ ...prev, microphone: 'denied' }));
      toast.error('Microphone access denied');
    }
  };

  const requestLocationPermission = async () => {
    try {
      await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject);
      });
      setPermissions(prev => ({ ...prev, location: 'granted' }));
      toast.success('Location access granted');
    } catch (error) {
      setPermissions(prev => ({ ...prev, location: 'denied' }));
      toast.error('Location access denied');
    }
  };

  const requestStoragePermission = async () => {
    // Storage permission is handled via file input
    setPermissions(prev => ({ ...prev, storage: 'granted' }));
    toast.success('Gallery access will be requested when needed');
  };

  const requestAllPermissions = async () => {
    if (permissions.camera !== 'granted') await requestCameraPermission();
    if (permissions.microphone !== 'granted') await requestMicrophonePermission();
    if (permissions.location !== 'granted') await requestLocationPermission();
    if (permissions.storage !== 'granted') await requestStoragePermission();
  };

  const getPermissionIcon = (status: PermissionStatus) => {
    switch (status) {
      case 'granted':
        return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case 'denied':
        return <XCircle className="w-5 h-5 text-red-500" />;
      case 'checking':
        return <AlertCircle className="w-5 h-5 text-gray-400 animate-pulse" />;
      default:
        return <AlertCircle className="w-5 h-5 text-yellow-500" />;
    }
  };

  const allGranted = permissions.camera === 'granted' && 
                     permissions.microphone === 'granted' && 
                     permissions.location === 'granted';

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 p-4">
      <Card className="w-full max-w-md shadow-2xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Video className="w-6 h-6" />
            Permissions Required
          </CardTitle>
          <CardDescription>
            Sapphire Live needs access to the following features to provide the best experience
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Video className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="font-medium">Camera</p>
                  <p className="text-sm text-gray-500">For video calls</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {getPermissionIcon(permissions.camera)}
                {permissions.camera !== 'granted' && (
                  <Button size="sm" onClick={requestCameraPermission}>
                    Allow
                  </Button>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Mic className="w-5 h-5 text-purple-600" />
                <div>
                  <p className="font-medium">Microphone</p>
                  <p className="text-sm text-gray-500">For audio calls</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {getPermissionIcon(permissions.microphone)}
                {permissions.microphone !== 'granted' && (
                  <Button size="sm" onClick={requestMicrophonePermission}>
                    Allow
                  </Button>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-red-600" />
                <div>
                  <p className="font-medium">Location</p>
                  <p className="text-sm text-gray-500">For better matching</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {getPermissionIcon(permissions.location)}
                {permissions.location !== 'granted' && (
                  <Button size="sm" onClick={requestLocationPermission}>
                    Allow
                  </Button>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Image className="w-5 h-5 text-green-600" />
                <div>
                  <p className="font-medium">Gallery</p>
                  <p className="text-sm text-gray-500">For profile photos</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {getPermissionIcon(permissions.storage)}
                {permissions.storage !== 'granted' && (
                  <Button size="sm" onClick={requestStoragePermission}>
                    Allow
                  </Button>
                )}
              </div>
            </div>
          </div>

          <div className="pt-4 space-y-2">
            {!allGranted && (
              <Button 
                className="w-full" 
                onClick={requestAllPermissions}
              >
                Grant All Permissions
              </Button>
            )}
            {allGranted && (
              <Button 
                className="w-full" 
                onClick={onAllGranted}
              >
                Continue to App
              </Button>
            )}
            <p className="text-xs text-center text-gray-500">
              You can change these permissions anytime in your browser settings
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}