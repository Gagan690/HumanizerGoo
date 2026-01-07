'use client';

import DashboardLayout from '../../components/DashboardLayout';

export default function AIDetectorPage() {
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
            className="bg-gray-100 rounded-lg border border-gray-300 flex flex-col"
            style={{ 
              width: '600px', 
              height: '300px',
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
            }}
          >
            {/* Main input area - no padding for edge-to-edge */}
            <div 
              className="w-full h-full overflow-auto"
              style={{ 
                padding: '0'
              }}
            >
              <textarea
                className="w-full h-full bg-transparent border-none outline-none resize-none text-black placeholder-gray-400"
                placeholder="Enter your text here..."
                style={{ 
                  fontFamily: "'Noto Sans', sans-serif",
                  padding: '4px'
                }}
              />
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
            {/* Speed Meter Widget - Centered */}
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
                {/* Needle at 0% (pointing left/green) */}
                <line
                  x1="60"
                  y1="60"
                  x2="60"
                  y2="15"
                  stroke="#000000"
                  strokeWidth="3"
                  strokeLinecap="round"
                  transform="rotate(0 60 60)"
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
                  0%
                </text>
              </svg>
            </div>

            {/* Output content area */}
            <div 
              className="w-full h-full p-4 overflow-auto"
            >
              <div
                className="w-full h-full text-black text-sm leading-relaxed"
                style={{ fontFamily: "'Noto Sans', sans-serif" }}
              >
                {/* Output text will appear here */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}


