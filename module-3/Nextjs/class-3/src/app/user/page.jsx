import React from 'react'
import Link from 'next/link'
import userData from '@/data/userData'

const User = () => {
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">User List</h1>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {userData.map(user => (
          <li key={user.id}>
            <Link
              href={`/user/${user.id}`}
              className="block h-full rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-lg hover:-translate-y-1"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-lg font-semibold text-white">
                  {user.name?.charAt(0)}
                </div>
                <h2 className="text-xl font-semibold text-gray-900">{user.name}</h2>
              </div>
              <p className="text-gray-600 mb-2">{user.email}</p>
              <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-700">
                Role: {user.role}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default User