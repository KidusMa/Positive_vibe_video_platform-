import React, { useState, useEffect, useCallback, useRef } from 'react';
import * as faceapi from 'face-api.js';

const MODEL_URL = 'https://unpkg.com/face-api.js@0.22.2/weights';

interface UseFaceRecognitionProps {
  cameraVideoRef: React.RefObject<HTMLVideoElement>;
  onLaughterDetected: () => void;
}

export const useFaceRecognition = ({ cameraVideoRef, onLaughterDetected }: UseFaceRecognitionProps) => {
  const [isFacialRecOn, setIsFacialRecOn] = useState(false);
  const [isInitializing, setIsInitializing] = useState(false);
  const [recognitionError, setRecognitionError] = useState<string | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const intervalRef = useRef<number | null>(null);
  const detectionPausedRef = useRef<boolean>(false);

  const loadModels = useCallback(async () => {
    if (faceapi.nets.tinyFaceDetector.params) return; // Models already loaded
    try {
      setIsInitializing(true);
      setRecognitionError(null);
      await Promise.all([
        faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
        faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
        faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL),
      ]);
    } catch (error) {
      console.error('Error loading face-api models:', error);
      setRecognitionError('Could not load AI models.');
    } finally {
      setIsInitializing(false);
    }
  }, []);

  const startCamera = useCallback(async () => {
    if (!cameraVideoRef.current || !navigator.mediaDevices?.getUserMedia) {
        setRecognitionError('Camera not supported.');
        return;
    }
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        streamRef.current = stream;
        cameraVideoRef.current.srcObject = stream;
        await cameraVideoRef.current.play();
        setRecognitionError(null);
    } catch (err) {
        console.error("Failed to start camera", err);
        setRecognitionError('Camera permission denied.');
        setIsFacialRecOn(false);
    }
  }, [cameraVideoRef]);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
    }
    if (cameraVideoRef.current) {
        cameraVideoRef.current.srcObject = null;
    }
  }, [cameraVideoRef]);
  
  const detectExpression = useCallback(async () => {
    if (!cameraVideoRef.current || detectionPausedRef.current || document.hidden) return;

    detectionPausedRef.current = true;
    try {
      const detections = await faceapi
        .detectSingleFace(cameraVideoRef.current, new faceapi.TinyFaceDetectorOptions({ scoreThreshold: 0.5 }))
        .withFaceExpressions();
      
      if (detections && detections.expressions.happy > 0.8) {
          onLaughterDetected();
      }
    } catch (error) {
      console.error("Error during face detection:", error);
    } finally {
        detectionPausedRef.current = false;
    }
  }, [cameraVideoRef, onLaughterDetected]);

  useEffect(() => {
    loadModels();
  }, [loadModels]);
  
  useEffect(() => {
    if (isFacialRecOn) {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [isFacialRecOn, startCamera, stopCamera]);

  useEffect(() => {
    const startDetection = async () => {
      if (isFacialRecOn && cameraVideoRef.current) {
        // Wait for video to be ready
        cameraVideoRef.current.onloadeddata = () => {
          if (intervalRef.current) clearInterval(intervalRef.current);
          intervalRef.current = window.setInterval(detectExpression, 1500);
        }
      }
    };
    
    startDetection();

    return () => {
      if (intervalRef.current) {
          clearInterval(intervalRef.current);
      }
    }
  }, [isFacialRecOn, cameraVideoRef, detectExpression]);

  const toggleFacialRec = () => {
    if (isInitializing) return;
    setIsFacialRecOn(prev => !prev);
  };

  return { isFacialRecOn, toggleFacialRec, isInitializing, recognitionError };
};