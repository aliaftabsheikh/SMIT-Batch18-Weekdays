import React from 'react'
import userData from '@/data/userData'

// export const dynamicParams = false;

// export function generateStaticParams() {
//     return userData.map(({ id }) => ({ id: String(id) }));
// }

const UserId = async ({params}) => {
    const {id} = await params;
    console.log("ID ------->", id);
    const data = userData.find((user) => user.id === Number(id));
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">User Details</h1>
        <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">{data.name}</h2>
            <p className="text-gray-600 mb-2">Email: {data.email}</p>
            <p className="text-gray-600 mb-2">Role: {data.role}</p>
        </div>
    </div>
  )
}

export default UserId