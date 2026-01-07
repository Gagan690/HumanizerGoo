'use client';

import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import DashboardLayout from '../components/DashboardLayout';

export default function Dashboard() {
  const { user } = useUser();
  const router = useRouter();
  
  const username = user?.firstName || user?.username || 'User';

  const features = [
    {
      title: 'Humanizer AI',
      description: 'Transform AI-generated text into natural, human-like content that reads authentically and engages your audience.',
      route: '/dashboard/humanizer',
    },
    {
      title: 'Grammar',
      description: 'Check and correct grammar, spelling, and punctuation errors to ensure your writing is clear and professional.',
      route: '/dashboard/grammar',
    },
    {
      title: 'AI Detector',
      description: 'Identify AI-generated content and analyze text authenticity to ensure originality and human authorship.',
      route: '/dashboard/ai-detector',
    },
    {
      title: 'Paraphrase',
      description: 'Rephrase and rewrite text while maintaining the original meaning, perfect for avoiding plagiarism and improving clarity.',
      route: '/dashboard/paraphrase',
    },
  ];

  return (
    <DashboardLayout>
      {/* Main Dashboard Content */}
      <div className="flex flex-col items-center justify-start pt-24 px-8 pb-8 min-h-full">
        {/* Greeting Header */}
        <div className="w-full max-w-6xl mb-12">
          <h2 className="text-4xl font-bold text-black text-center" style={{ fontFamily: "'Manrope', sans-serif" }}>
            Hey!! {username} 😎
          </h2>
        </div>

        {/* Feature Cards Grid */}
        <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <button
              key={index}
              onClick={() => router.push(feature.route)}
              className="bg-gray-100 hover:bg-gray-200 rounded-xl p-8 transition-all duration-200 hover:shadow-lg transform hover:scale-[1.02] flex flex-col items-start text-left group"
            >
              <h3 className="text-2xl font-semibold text-black mb-4 group-hover:text-gray-800" style={{ fontFamily: "'Manrope', sans-serif" }}>
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed" style={{ fontFamily: "'Noto Sans', sans-serif" }}>
                {feature.description}
              </p>
            </button>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}

