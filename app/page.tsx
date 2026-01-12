'use client';

import { SignInButton, SignUpButton, SignedIn } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function HumanizerGoo() {
  const router = useRouter();

  return (
    <>
      <SignedIn>
        <RedirectToDashboard />
      </SignedIn>
      <div className="relative w-screen h-screen overflow-hidden">
        {/* Video Background */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover"
          style={{
            filter: 'blur(4px)',
            transform: 'scale(1.1)', // Slight scale to prevent blur edges
          }}
        >
          <source src="/Image/Background/Planet_Video_Generation.mp4" type="video/mp4" />
        </video>
        
        {/* Overlay for better button visibility */}
        <div className="absolute inset-0 bg-black/20"></div>
        
        {/* Centered Buttons */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full gap-6">
          <h1 className="text-5xl font-bold text-white mb-8 drop-shadow-lg">HumanizerGoo</h1>
          
          <div className="flex gap-6">
            <SignInButton mode="modal" fallbackRedirectUrl="/dashboard">
              <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 text-lg">
                Login
              </button>
            </SignInButton>
            
            <SignUpButton mode="modal" fallbackRedirectUrl="/dashboard">
              <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 text-lg">
                Signup
              </button>
            </SignUpButton>
          </div>
        </div>
    </div>
    </>
  );
}

function RedirectToDashboard() {
  const router = useRouter();
  
  useEffect(() => {
    router.push('/dashboard');
  }, [router]);
  
  return null;
}
