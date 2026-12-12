import React from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import Logo from '../Components/Container/Logo'

function Footer() {
  const authStatus = useSelector((state) => state.auth.status)

  return (
    <footer className="border-t border-neutral-200 bg-white px-6 dark:border-neutral-800 dark:bg-slate-900">
      <div className="mx-auto max-w-7xl py-8">
        <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
          <Link
            to="/"
            className="flex items-center gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
            aria-label="Blog App home"
          >
            <Logo width="70px" />
            <span className="text-left">
              <span className="block font-semibold text-neutral-900 dark:text-neutral-100">
                Blog App
              </span>
              <span className="block text-xs text-neutral-500 dark:text-neutral-400">
                Read, write, and share stories
              </span>
            </span>
          </Link>

          <nav aria-label="Footer navigation">
            <ul className="flex items-center justify-center gap-2">
              <li>
                <Link
                  to="/"
                  className="rounded-full px-4 py-2 text-sm font-medium text-neutral-600 transition-colors hover:bg-blue-100 hover:text-neutral-950 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-50"
                >
                  Home
                </Link>
              </li>
              {authStatus ? (
                <>
                  <li>
                    <Link
                      to="/all-posts"
                      className="rounded-full px-4 py-2 text-sm font-medium text-neutral-600 transition-colors hover:bg-blue-100 hover:text-neutral-950 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-50"
                    >
                      All Posts
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/add-post"
                      className="rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
                    >
                      Write
                    </Link>
                  </li>
                </>
              ) : (
                <li>
                  <Link
                    to="/login"
                    className="rounded-full bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700"
                  >
                    Get started
                  </Link>
                </li>
              )}
            </ul>
          </nav>
        </div>

        <div className="mt-7 border-t border-neutral-200 pt-5 text-center dark:border-neutral-800">
          <p className="text-sm text-neutral-500 dark:text-neutral-400">
            © 2026 Blog App. Made for stories worth sharing.
          </p>
        </div>
      </div>
    </footer>
  )

}

export default Footer




   
     