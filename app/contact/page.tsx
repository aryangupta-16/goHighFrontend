import Link from 'next/link';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#F7F8F5] flex items-center justify-center p-4">
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-[#2F6F4E] rounded-full mb-6">
          <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
        <h1 className="text-4xl font-bold text-[#1C1E1A] mb-4">Contact Us</h1>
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
