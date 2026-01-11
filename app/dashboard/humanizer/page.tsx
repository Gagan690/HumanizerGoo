'use client';

import { useState, useRef } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import { humanizeText, APIError } from '../../lib/api';

export default function HumanizerPage() {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      setInputText(text);
      setError(null);
      // Focus the textarea after pasting
      if (textareaRef.current) {
        textareaRef.current.focus();
      }
    } catch (err) {
      setError('Failed to read clipboard. Please use Ctrl+V to paste.');
    }
  };

  const handleHumanize = async () => {
    if (!inputText.trim()) {
      setError('Please enter some text to humanize');
      return;
    }

    setLoading(true);
    setError(null);
    setOutputText('');

    try {
      const result = await humanizeText(inputText);
      setOutputText(result);
    } catch (err) {
      if (err instanceof APIError) {
        setError(`Error: ${err.message}`);
      } else {
        setError('An unexpected error occurred. Please try again.');
      }
      console.error('Humanize error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="flex flex-col items-center pt-16 px-8 pb-8 min-h-full">
        {/* Centered Main Heading */}
        <h2 
          className="text-4xl font-bold text-black text-center mb-12" 
          style={{ fontFamily: "'Manrope', sans-serif" }}
        >
          Humanizer AI
        </h2>

        {/* Two Equal Boxes Side by Side */}
        <div className="w-full max-w-7xl flex gap-6 justify-center">
          {/* Left Box - Input */}
          <div 
            className="bg-gray-100 rounded-lg border border-gray-300 flex flex-col relative"
            style={{ 
              width: '45%', 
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
            
            {/* Main input area - relative positioning for bottom button */}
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
                  // Handle Ctrl+V / Cmd+V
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
                  onClick={handleHumanize}
                  disabled={loading || !inputText.trim()}
                  className="bg-red-600 hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white px-5 py-2 rounded text-sm font-medium transition-colors shadow-md"
                  style={{ fontFamily: "'Manrope', sans-serif" }}
                >
                  {loading ? 'Processing...' : 'Humanize'}
                </button>
              </div>
            </div>
          </div>

          {/* Right Box - Output */}
          <div 
            className="bg-gray-100 rounded-lg border border-gray-300 flex flex-col"
            style={{ 
              width: '45%', 
              height: '300px',
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
            }}
          >
            {/* Output content area */}
            <div 
              className="w-full h-full p-4 overflow-auto"
              style={{
                scrollbarWidth: 'thin'
              }}
            >
              {error && (
                <div className="text-red-600 text-sm mb-2" style={{ fontFamily: "'Noto Sans', sans-serif" }}>
                  {error}
                </div>
              )}
              {loading ? (
                <div className="text-gray-500 text-sm" style={{ fontFamily: "'Noto Sans', sans-serif" }}>
                  Humanizing your text...
                </div>
              ) : (
                <div
                  className="w-full h-full text-black text-sm leading-relaxed whitespace-pre-wrap"
                  style={{ fontFamily: "'Noto Sans', sans-serif" }}
                >
                  {outputText}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}


