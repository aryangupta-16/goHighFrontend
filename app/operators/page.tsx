import Link from 'next/link';

export default function OperatorsPage() {
  return (
    <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center p-4">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-[#2F6F4E] rounded-full mb-6">
          <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <h1 className="text-4xl font-bold text-[#1C1E1A] mb-4">All Operators</h1>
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
