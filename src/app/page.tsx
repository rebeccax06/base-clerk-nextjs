import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'

export default async function Home() {
  const { userId } = await auth()
  
  if (!userId) {
    redirect('/sign-in')
  }

  return (
    <div className="flex min-h-screen items-center justify-center">
      <main className="text-center">
        <h1 className="text-4xl font-bold mb-4">Hello World</h1>
        <p className="text-lg text-gray-600">Welcome to your Clerk + Next.js app</p>
      </main>
    </div>
  );
}

