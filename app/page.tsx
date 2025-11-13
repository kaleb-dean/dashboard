'use client'
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import { useState, useEffect } from 'react'
import { CardSkeleton, CardsSkeleton, DashboardSkeleton, RevenueChartSkeleton, LatestInvoicesSkeleton } from '@/app/ui/skeletons'
import Messaging from '@/app/components/messaging'
export default function Page() {
  const solutions = ['AI', 'Communication', 'Enterprise']
  const [current, setCurrent] = useState(0)
  const [hidden, setHidden] = useState(true)
  const increase = () => {
    setCurrent(current === solutions.length - 1 ? 0 : current + 1)
  }

  return (
    <main className="flex flex-col p-6">
      <header className='flex gap-10 bg-blue-500 rounded-lg pl-4'>
        <h1 className='text-blue-100'>Enlightenment Digital</h1>
          <button
            onClick={increase}
            className="rounded-lg bg-blue-500 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-400 md:text-base"
          >View Solutions</button>
      </header>
      <article className="main mt-4 flex grow flex-col gap-4 md:flex-row">
        <section className="flex flex-col justify-center gap-6 rounded-lg bg-gray-50 px-6 py-10 md:w-2/5 md:px-20">
          <p className={`text-xl text-gray-800 md:text-3xl md:leading-normal`}>
            Welcome to <strong className="text-blue-400">ED.ai Dashboard. </strong> 
            This is an extension of the 
            <a href="https://nextjs.org/learn/" className="text-blue-400"> Next.js Learn Course </a>
            by Vercel.
          </p>
          <section className="p-6 md:w-3/5 md:px-28 md:py-12">
          <button 
            className="flex items-center gap-5 self-start rounded-lg bg-blue-400 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-400 md:text-base"
            onClick={() => setHidden(!hidden)}
          >
            {solutions[current]} Solutions
            <ArrowRightIcon className="w-5 md:w-6" />
          </button>
        </section>
        </section>
        { !hidden &&  current === 0 && <RevenueChartSkeleton /> }
        { !hidden && current === 1 && <Messaging /> }
        { !hidden && current === 2 && <CardsSkeleton /> }
      </article>
    </main>
  );
}
