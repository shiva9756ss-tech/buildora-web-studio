import React from 'react'

export default function ServiceCard({icon, title, description, onRequest}){
  return (
    <div className="border rounded-lg p-6 hover:shadow-lg transition-shadow bg-white">
      <div className="h-12 w-12 flex items-center justify-center rounded-md bg-gray-100 text-primary">{icon}</div>
      <h3 className="mt-4 text-lg font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-gray-600">{description}</p>
      <div className="mt-4">
        <button onClick={onRequest} className="inline-block bg-primary text-white px-4 py-2 rounded">Request Quote</button>
      </div>
    </div>
  )
}
