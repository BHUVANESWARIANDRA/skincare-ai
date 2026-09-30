import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Upload, Sun, Eye, AlertCircle, CheckCircle2, RefreshCw, ArrowRight, X, ShieldAlert } from 'lucide-react';
import { VoiceButton } from '../components/VoiceButton';
import { useLanguage } from '../i18n/LanguageContext';

export const Scan: React.FC = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [permissionState, setPermissionState] = useState<'prompt' | 'granted' | 'denied'>('prompt');

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Clean up media tracks when unmounting or stopping camera
  const stopCameraStream = (activeStream?: MediaStream | null) => {
    const s = activeStream || stream;
    if (s) {
      s.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
    setIsCameraOpen(false);
  };

  useEffect(() => {
    return () => {
      stopCameraStream();
    };
  }, []);

  // Open Real Camera with MediaDevices API
  const startCamera = async () => {
    setCameraError(null);
    stopCameraStream();

    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraError(t('cameraUnavailableError'));
      return;
    }

    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: 'environment' },
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });

      setStream(mediaStream);
      setIsCameraOpen(true);
      setPermissionState('granted');

      // Attach stream to video element
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err: any) {
      console.warn('Camera access error:', err);
      if (err.name === 'NotAllowedError' || err.name === 'PermissionDeniedError') {
        setPermissionState('denied');
        setCameraError(t('cameraDeniedError'));
      } else if (err.name === 'NotFoundError' || err.name === 'DevicesNotFoundError') {
        setCameraError(t('cameraUnavailableError'));
      } else {
        setCameraError('Unable to open camera. Please try uploading an image from gallery instead.');
      }
      setIsCameraOpen(false);
    }
  };

  // Re-attach video stream if videoRef mounts
  useEffect(() => {
    if (isCameraOpen && stream && videoRef.current) {
      videoRef.current.srcObject = stream;
    }
  }, [isCameraOpen, stream]);

  // Capture frame to canvas
  const handleCapturePhoto = () => {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current || document.createElement('canvas');

    const width = video.videoWidth || 640;
    const height = video.videoHeight || 480;

    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(video, 0, 0, width, height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
      setCapturedImage(dataUrl);
      stopCameraStream();
    }
  };

  // Gallery File Upload
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCameraError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setCameraError('Please select a valid image file (JPEG, PNG, WEBP).');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setCameraError('Image file size must be less than 10MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCapturedImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRetake = () => {
    setCapturedImage(null);
    startCamera();
  };

  const handleUsePhoto = () => {
    if (!capturedImage) return;
    sessionStorage.setItem('pending_skin_image', capturedImage);
    navigate('/quality-check');
  };

  const scanSpeechText = `${t('scanTitle')}. ${t('scanInstruction')}. ${t('tip1')}. ${t('tip2')}.`;

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      {/* Hidden Canvas & File Input */}
      <canvas ref={canvasRef} className="hidden" />
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-pink-600 to-indigo-600 p-6 rounded-3xl text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black flex items-center gap-2">
            <span>📷 {t('scanTitle')}</span>
          </h2>
          <p className="text-sm text-pink-100 font-bold mt-1">
            {t('scanInstruction')}
          </p>
        </div>
        <VoiceButton textToSpeak={scanSpeechText} variant="secondary" size="md" className="bg-white/20 text-white hover:bg-white/30 border-white/30" />
      </div>

      {/* Camera Error / Permission Alert */}
      {cameraError && (
        <div className="bg-rose-50 border-3 border-rose-400 p-5 rounded-3xl flex items-start gap-3 text-rose-950 shadow-lg">
          <ShieldAlert className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <h4 className="font-black text-base">Camera Error</h4>
            <p className="text-sm font-bold leading-relaxed">{cameraError}</p>
            <div className="pt-2 flex items-center gap-3">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white font-black text-xs rounded-xl shadow"
              >
                Upload from Gallery
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MAIN CAPTURE OPTIONS (When camera is closed & no image captured) */}
      {!isCameraOpen && !capturedImage && (
        <div className="bg-gradient-to-br from-white via-purple-50/60 to-pink-50/60 p-6 sm:p-10 rounded-3xl border-4 border-dashed border-purple-300 shadow-2xl space-y-8 text-center">
          <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-tr from-purple-500 via-pink-500 to-amber-400 text-white flex items-center justify-center shadow-xl shadow-purple-500/30">
            <Camera className="w-12 h-12" />
          </div>

          <div className="space-y-2 max-w-md mx-auto">
            <h3 className="text-2xl font-black text-slate-900">
              Select an option to capture your skin area
            </h3>
            <p className="text-sm text-purple-900 font-bold">
              Open your camera or choose a photo from your device gallery.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto pt-2">
            <button
              type="button"
              onClick={startCamera}
              className="py-5 px-6 bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 hover:from-pink-700 hover:to-indigo-700 text-white font-black text-xl rounded-2xl shadow-xl shadow-purple-500/30 flex items-center justify-center gap-3 transition-transform active:scale-95 touch-target-lg"
            >
              <Camera className="w-7 h-7" />
              <span>📷 {t('takePhoto')}</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="py-5 px-6 bg-gradient-to-r from-cyan-500 via-teal-500 to-emerald-500 hover:from-cyan-600 hover:to-emerald-600 text-white font-black text-xl rounded-2xl shadow-xl shadow-cyan-500/30 flex items-center justify-center gap-3 transition-transform active:scale-95 touch-target-lg"
            >
              <Upload className="w-7 h-7 text-white" />
              <span>🖼 {t('uploadImage')}</span>
            </button>
          </div>
        </div>
      )}

      {/* REAL CAMERA PREVIEW INTERFACE */}
      {isCameraOpen && (
        <div className="bg-slate-950 p-4 sm:p-6 rounded-3xl text-white space-y-4 shadow-2xl text-center border-4 border-pink-500">
          <div className="flex items-center justify-between px-2">
            <span className="text-xs font-black text-pink-300 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-emerald-400 animate-ping"></span>
              Live Camera Feed
            </span>
            <button
              type="button"
              onClick={() => stopCameraStream()}
              className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Video Stream Container */}
          <div className="relative rounded-2xl overflow-hidden aspect-video bg-black flex items-center justify-center border-2 border-pink-400/50">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover"
            />
            {/* Alignment Guide Box */}
            <div className="absolute inset-0 border-4 border-dashed border-pink-400 animate-pulse pointer-events-none m-6 rounded-2xl flex items-center justify-center">
              <span className="text-xs font-black text-white bg-purple-900/90 px-4 py-2 rounded-full shadow-lg border border-pink-300">
                Position affected skin area here
              </span>
            </div>
          </div>

          {/* Camera Controls */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={handleCapturePhoto}
              className="py-4 px-8 bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 hover:from-emerald-500 hover:to-cyan-500 text-slate-950 font-black text-xl rounded-2xl shadow-xl flex items-center gap-3 active:scale-95 touch-target-lg"
            >
              <Camera className="w-7 h-7" />
              <span>{t('capturePhoto')}</span>
            </button>

            <button
              type="button"
              onClick={() => stopCameraStream()}
              className="py-4 px-6 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-base rounded-2xl flex items-center gap-2"
            >
              <X className="w-5 h-5" />
              <span>{t('closeCamera')}</span>
            </button>
          </div>
        </div>
      )}

      {/* CAPTURED IMAGE PREVIEW INTERFACE */}
      {capturedImage && !isCameraOpen && (
        <div className="bg-gradient-to-br from-white via-emerald-50/50 to-teal-50/50 p-6 sm:p-8 rounded-3xl border-3 border-emerald-400 shadow-2xl space-y-6">
          <div className="flex items-center justify-between border-b-2 border-emerald-200 pb-3">
            <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-6 h-6 text-emerald-600" />
              <span>Captured Skin Image</span>
            </h3>
            <span className="text-xs font-black px-3 py-1 bg-emerald-500 text-white rounded-full shadow-sm">
              Ready for Check
            </span>
          </div>

          <div className="max-w-md mx-auto aspect-square rounded-2xl overflow-hidden bg-slate-100 border-4 border-white shadow-xl">
            <img
              src={capturedImage}
              alt="Captured skin preview"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
            <button
              type="button"
              onClick={handleRetake}
              className="py-4 px-6 bg-white hover:bg-purple-50 text-purple-900 font-black text-lg rounded-2xl border-2 border-purple-300 flex items-center justify-center gap-2 shadow-md touch-target-lg"
            >
              <RefreshCw className="w-5 h-5 text-purple-600" />
              <span>{t('retake')}</span>
            </button>

            <button
              type="button"
              onClick={handleUsePhoto}
              className="py-4 px-6 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 hover:from-emerald-700 hover:to-cyan-700 text-white font-black text-lg rounded-2xl shadow-xl flex items-center justify-center gap-2 touch-target-lg"
            >
              <span>{t('usePhoto')}</span>
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}

      {/* PHOTO TIPS CARD */}
      <div className="bg-white p-6 rounded-3xl border-3 border-purple-200 shadow-lg space-y-4">
        <h4 className="text-lg font-black text-slate-900 flex items-center gap-2">
          <Sun className="w-5 h-5 text-amber-500" />
          <span>{t('tipsTitle')}</span>
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-slate-900 font-bold">
          <div className="flex items-center gap-3 p-3.5 bg-gradient-to-r from-amber-100 to-orange-100 rounded-2xl border border-amber-300">
            <Sun className="w-5 h-5 text-amber-600 shrink-0" />
            <span>{t('tip1')}</span>
          </div>
          <div className="flex items-center gap-3 p-3.5 bg-gradient-to-r from-cyan-100 to-blue-100 rounded-2xl border border-cyan-300">
            <Eye className="w-5 h-5 text-cyan-600 shrink-0" />
            <span>{t('tip2')}</span>
          </div>
          <div className="flex items-center gap-3 p-3.5 bg-gradient-to-r from-rose-100 to-pink-100 rounded-2xl border border-rose-300">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
            <span>{t('tip3')}</span>
          </div>
          <div className="flex items-center gap-3 p-3.5 bg-gradient-to-r from-emerald-100 to-teal-100 rounded-2xl border border-emerald-300">
            <Camera className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{t('tip4')}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
