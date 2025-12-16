'use client';

import Link from 'next/link';
import { TrendingUp } from 'lucide-react';
import { usePathname } from 'next/navigation';


export function SimpleNavbar({page=""}: {page?: string}) {
    const pathName = usePathname()
    const signupRoutes = ['/signup', '/auth/signup']
    const loginRoutes = ['/login', '/auth/login']

    const isSignupRoute = signupRoutes.includes(pathName)
    const isLoginRoute = loginRoutes.includes(pathName)
    console.log(isSignupRoute)

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-6">
        
        {/* Logo/Brand Name */}
        <div className="flex items-center space-x-3">
            <div className="w-10 aspect-square w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <TrendingUp color='white'/>
            </div>
            <Link href="/" className="text-xl font-bold text-slate-900">
                {" "}Foresight Finance
            </Link>
        </div>
        
        <div className="flex justify-center items-center space-x-4">
            {
                isSignupRoute && <div className="text-sm text-slate-500 align-items-center">Already have an account?</div>
            }
            {
                isLoginRoute && <div className="text-sm text-slate-500 align-items-center">Don't have an account?</div>
            }
            {
                !isLoginRoute &&
                <Link 
                    href="/auth/login" 
                    className="text-sm font-semibold leading-6 text-gray-700 hover:text-gray-900"
                >
                    Log in
                </Link>
            }
          

           {
            !isSignupRoute &&
                <Link
                    href="/auth/signup"
                    className="rounded-md bg-purple-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-purple-500 focus-visible:outline-purple-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition duration-150"
                >
                    Sign up
                </Link>
            }
        </div>
      </nav>
    </header>
  );
}