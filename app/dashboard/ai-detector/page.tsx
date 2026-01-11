'use client';

import { useState, useRef } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import { detectAI, APIError } from '../../lib/api';

export default function AIDetectorPage() {
  const [inputText, setInputText] = useState('');
  const [aiPercentage, setAiPercentage] = useState(0);
  const [analysis, setAnalysis] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setInputText(text);
      setError(null);
      if (textareaRef.current) {
        textareaRef.current.focus();
      }
    } catch (err) {
      setError('Failed to read clipboard. Please use Ctrl+V to paste.');
    }
  };

  const handleDetect = async () => {
    if (!inputText.trim()) {
      setError('Please enter some text to analyze');
      return;
    }

    setLoading(true);
    setError(null);
    setAnalysis('');
    setAiPercentage(0);

    try {
      const result = await detectAI(inputText);
      setAiPercentage(result.percentage);
      setAnalysis(result.result);
    } catch (err) {
      if (err instanceof APIError) {
        setError(`Error: ${err.message}`);
      } else {
        setError('An unexpected error occurred. Please try again.');
      }
      console.error('AI detection error:', err);
    } finally {
      setLoading(false);
    }
  };

  // Calculate needle rotation: 0% = -90deg (left/green), 100% = 90deg (right/red)
  const needleRotation = -90 + (aiPercentage / 100) * 180;

  return (
    <DashboardLayout>
      <div className="flex flex-col items-center pt-16 px-8 pb-8 min-h-full">
        {/* Centered Main Heading */}
        <h2 
          className="text-4xl font-bold text-black text-center mb-12" 
          style={{ fontFamily: "'Manrope', sans-serif" }}
        >
          AI Detector
        </h2>

        {/* Two Boxes Side by Side */}
        <div className="w-full max-w-7xl flex gap-6 justify-center items-start">
          {/* Left Box - Input (Wider: ~600px) */}
          <div 
            className="bg-gray-100 rounded-lg border border-gray-300 flex flex-col relative"
            style={{ 
              width: '600px', 
              height: '300px',
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
            }}
          >
            {/* Top bar with Standard and Paste buttons */}
            <div 
              className="border-b border-gray-300 bg-gray-200 rounded-t-lg flex items-center justify-between"
              style={{ 
                height: '40px',
                padding: '0 12px'
              }}
            >
              {/* Standard button - active by default */}
              <button
                className="bg-blue-600 text-white px-4 py-1.5 rounded text-sm font-medium cursor-default"
                style={{ fontFamily: "'Manrope', sans-serif" }}
                disabled
              >
                Standard
              </button>
              
              {/* Paste button */}
              <button
                onClick={handlePaste}
                className="bg-white hover:bg-gray-50 text-blue-600 border border-blue-600 px-4 py-1.5 rounded text-sm font-medium transition-colors"
                style={{ fontFamily: "'Manrope', sans-serif" }}
                title="Paste from clipboard (Ctrl+V)"
              >
                Paste
              </button>
            </div>
            
            {/* Main input area */}
            <div 
              className="flex-1 relative"
              style={{ 
                height: 'calc(100% - 40px)'
              }}
            >
              <textarea
                ref={textareaRef}
                value={inputText}
                onChange={(e) => {
                  setInputText(e.target.value);
                  setError(null);
                }}
                onKeyDown={(e) => {
                  if ((e.ctrlKey || e.metaKey) && e.key === 'v') {
                    e.preventDefault();
                    handlePaste();
                  }
                }}
                className="w-full h-full bg-transparent border-none outline-none resize-none text-black p-4"
                style={{ 
                  fontFamily: "'Noto Sans', sans-serif",
                  scrollbarWidth: 'thin'
                }}
                disabled={loading}
              />
              
              {/* Execute button at bottom right */}
              <div 
                className="absolute bottom-3 right-3"
              >
                <button
                  onClick={handleDetect}
                  disabled={loading || !inputText.trim()}
                  className="bg-red-600 hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-5 py-2 rounded text-sm font-medium transition-colors shadow-md"
                  style={{ fontFamily: "'Manrope', sans-serif" }}
                >
                  {loading ? 'Detecting...' : 'Detect AI'}
                </button>
              </div>
            </div>
          </div>

          {/* Right Box - Output (Narrower) */}
          <div 
            className="bg-gray-100 rounded-lg border border-gray-300 flex flex-col relative"
            style={{ 
              width: 'calc((100% - 600px - 24px) * 0.4)', 
              minWidth: '280px',
              maxWidth: '350px',
              height: '300px',
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
            }}
          >
            {/* AI Detection Gauge - Centered */}
            <div 
              className="absolute"
              style={{
                width: '120px',
                height: '120px',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)'
              }}
            >
              <svg 
                viewBox="0 0 120 120" 
                style={{ width: '100%', height: '100%' }}
              >
                {/* Outer circle */}
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke="#e5e7eb"
                  strokeWidth="8"
                />
                {/* Green arc (0-50%) */}
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="8"
                  strokeDasharray={`${2 * Math.PI * 50 * 0.5} ${2 * Math.PI * 50}`}
                  strokeDashoffset={2 * Math.PI * 50 * 0.75}
                  transform="rotate(-90 60 60)"
                  strokeLinecap="round"
                />
                {/* Red arc (50-100%) */}
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="8"
                  strokeDasharray={`${2 * Math.PI * 50 * 0.5} ${2 * Math.PI * 50}`}
                  strokeDashoffset={2 * Math.PI * 50 * 0.75}
                  transform="rotate(90 60 60)"
                  strokeLinecap="round"
                />
                {/* Needle - dynamically rotated based on percentage */}
                <line
                  x1="60"
                  y1="60"
                  x2="60"
                  y2="15"
                  stroke="#000000"
                  strokeWidth="3"
                  strokeLinecap="round"
                  transform={`rotate(${needleRotation} 60 60)`}
                  style={{ transition: 'transform 0.5s ease-in-out' }}
                />
                {/* Center circle */}
                <circle
                  cx="60"
                  cy="60"
                  r="8"
                  fill="#000000"
                />
                {/* Percentage text */}
                <text
                  x="60"
                  y="75"
                  textAnchor="middle"
                  fontSize="14"
                  fontWeight="bold"
                  fill="#000000"
                  style={{ fontFamily: "'Manrope', sans-serif" }}
                >
                  {loading ? '...' : `${Math.round(aiPercentage)}%`}
                </text>
              </svg>
            </div>

            {/* Analysis content area - below gauge */}
            <div 
              className="absolute bottom-0 left-0 right-0 p-4"
              style={{ 
                maxHeight: '40%',
                overflow: 'auto',
                scrollbarWidth: 'thin'
              }}
            >
              {error && (
                <div className="text-red-600 text-xs mb-2" style={{ fontFamily: "'Noto Sans', sans-serif" }}>
                  {error}
                </div>
              )}
              {loading ? (
                <div className="text-gray-500 text-xs text-center" style={{ fontFamily: "'Noto Sans', sans-serif" }}>
                  Analyzing text...
                </div>
              ) : analysis ? (
                <div
                  className="text-black text-xs leading-relaxed"
                  style={{ fontFamily: "'Noto Sans', sans-serif" }}
                >
                  {analysis}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
