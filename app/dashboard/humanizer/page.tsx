'use client';

import DashboardLayout from '../../components/DashboardLayout';

export default function HumanizerPage() {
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
            className="bg-gray-100 rounded-lg border border-gray-300 flex flex-col"
            style={{ 
              width: '45%', 
              height: '300px',
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
            }}
          >
            {/* Reserved space for future control buttons (10% of height) */}
            <div 
              className="border-b border-gray-300 bg-gray-200 rounded-t-lg"
              style={{ 
                height: '10%',
                minHeight: '30px',
                padding: '8px 12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end'
              }}
            >
              {/* Placeholder for future control buttons */}
            </div>
            
            {/* Main input area */}
            <div 
              className="flex-1 p-4 overflow-auto"
              style={{ 
                height: '90%'
              }}
            >
              <textarea
                className="w-full h-full bg-transparent border-none outline-none resize-none text-black placeholder-gray-400"
                placeholder="Enter your text here..."
                style={{ fontFamily: "'Noto Sans', sans-serif" }}
              />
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


