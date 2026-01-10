import Link from 'next/link';

export default function TreksPage() {
  return (
    <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center p-4">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-[#2F6F4E] rounded-full mb-6">
          <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 className="text-4xl font-bold text-[#1C1E1A] mb-4">All Treks</h1>
        <p className="text-xl text-gray-600 mb-8">Coming Soon</p>
        <Link href="/">
          <button className="bg-[#2F6F4E] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#265940] transition-all">
            Back to Home
          </button>
        </Link>
      </div>
    </div>
  );
}
