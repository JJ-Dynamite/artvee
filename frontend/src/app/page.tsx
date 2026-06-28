'use client';
import Head from 'next/head';
export default function Home() {
  return (
    <>
      <Head><title>artvee</title></Head>
      <main className="min-h-screen bg-gray-950 text-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-5xl font-bold mb-4">artvee</h1>
          <p className="text-gray-400">Free hi-res public-domain art</p>
        </div>
      </main>
    </>
  );
}
