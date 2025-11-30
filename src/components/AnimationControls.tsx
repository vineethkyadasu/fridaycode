"use client";
import { useState } from "react";

type EntryAnimationType = 
  | 'fadeSlide' 
  | 'scaleRotate' 
  | 'clipPath' 
  | 'blurFocus' 
  | 'glitch' 
  | 'flip3D' 
  | 'splitStagger';

type ExitAnimationType = 
  | 'fadeSlide' 
  | 'scaleBlur' 
  | 'splitScatter' 
  | 'slideHorizontal' 
  | 'rotate3D';

type Props = {
  entryAnimation: EntryAnimationType;
  exitAnimation: ExitAnimationType;
  enableContinuousEffects: boolean;
  enableInteractiveEffects: boolean;
  onEntryAnimationChange: (animation: EntryAnimationType) => void;
  onExitAnimationChange: (animation: ExitAnimationType) => void;
  onContinuousEffectsToggle: (enabled: boolean) => void;
  onInteractiveEffectsToggle: (enabled: boolean) => void;
};

export default function AnimationControls({
  entryAnimation,
  exitAnimation,
  enableContinuousEffects,
  enableInteractiveEffects,
  onEntryAnimationChange,
  onExitAnimationChange,
  onContinuousEffectsToggle,
  onInteractiveEffectsToggle
}: Props) {
  const [isOpen, setIsOpen] = useState(false);

  const entryAnimations: { value: EntryAnimationType; label: string }[] = [
    { value: 'splitStagger', label: 'Split Stagger' },
    { value: 'fadeSlide', label: 'Fade + Slide' },
    { value: 'scaleRotate', label: 'Scale + Rotate' },
    { value: 'clipPath', label: 'Clip Path' },
    { value: 'blurFocus', label: 'Blur to Focus' },
    { value: 'glitch', label: 'Glitch Effect' },
    { value: 'flip3D', label: '3D Flip' }
  ];

  const exitAnimations: { value: ExitAnimationType; label: string }[] = [
    { value: 'fadeSlide', label: 'Fade + Slide' },
    { value: 'scaleBlur', label: 'Scale + Blur' },
    { value: 'splitScatter', label: 'Split Scatter' },
    { value: 'slideHorizontal', label: 'Slide Horizontal' },
    { value: 'rotate3D', label: '3D Rotate' }
  ];

  return (
    <div className="fixed top-20 left-6 z-50">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300"
      >
        🎬 Animation Controls
      </button>

      {isOpen && (
        <div className="absolute top-12 left-0 bg-black/80 backdrop-blur-md text-white p-6 rounded-lg border border-white/20 min-w-[300px] space-y-4">
          {/* Entry Animation */}
          <div>
            <label className="block text-sm font-medium mb-2">Entry Animation</label>
            <select
              value={entryAnimation}
              onChange={(e) => onEntryAnimationChange(e.target.value as EntryAnimationType)}
              className="w-full bg-white/10 border border-white/20 rounded px-3 py-2 text-white focus:outline-none focus:border-white/40"
            >
              {entryAnimations.map(({ value, label }) => (
                <option key={value} value={value} className="bg-black text-white">
                  {label}
                </option>
              ))}
            </select>
          </div>

          {/* Exit Animation */}
          <div>
            <label className="block text-sm font-medium mb-2">Exit Animation</label>
            <select
              value={exitAnimation}
              onChange={(e) => onExitAnimationChange(e.target.value as ExitAnimationType)}
              className="w-full bg-white/10 border border-white/20 rounded px-3 py-2 text-white focus:outline-none focus:border-white/40"
            >
              {exitAnimations.map(({ value, label }) => (
                <option key={value} value={value} className="bg-black text-white">
                  {label}
                </option>
              ))}
            </select>
          </div>

          {/* Continuous Effects Toggle */}
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Continuous Effects</label>
            <button
              onClick={() => onContinuousEffectsToggle(!enableContinuousEffects)}
              className={`w-12 h-6 rounded-full transition-all duration-300 ${
                enableContinuousEffects ? 'bg-blue-500' : 'bg-white/20'
              }`}
            >
              <div
                className={`w-5 h-5 bg-white rounded-full transition-transform duration-300 ${
                  enableContinuousEffects ? 'translate-x-6' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>

          {/* Interactive Effects Toggle */}
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium">Interactive Effects</label>
            <button
              onClick={() => onInteractiveEffectsToggle(!enableInteractiveEffects)}
              className={`w-12 h-6 rounded-full transition-all duration-300 ${
                enableInteractiveEffects ? 'bg-blue-500' : 'bg-white/20'
              }`}
            >
              <div
                className={`w-5 h-5 bg-white rounded-full transition-transform duration-300 ${
                  enableInteractiveEffects ? 'translate-x-6' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>

          {/* Animation Info */}
          <div className="text-xs text-white/60 space-y-1 pt-2 border-t border-white/20">
            <p><strong>Continuous:</strong> Floating, gradient shift, letter spacing</p>
            <p><strong>Interactive:</strong> Mouse parallax, character repulsion</p>
            <p><strong>Tip:</strong> Try different combinations for unique effects!</p>
          </div>
        </div>
      )}
    </div>
  );
}

