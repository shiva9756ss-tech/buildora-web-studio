import React from 'react'

export default function Footer(){
  return (
    <footer className="bg-white border-t mt-12">
      <div className="max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between">
        <p className="text-sm text-gray-600">© {new Date().getFullYear()} Buildora Web Studio — Shivam Kumar. All rights reserved.</p>
        <div className="mt-3 md:mt-0 text-sm text-gray-600">Based in Agra • <a href="mailto:buildorawebstudio@gmail.com" className="text-primary">buildorawebstudio@gmail.com</a></div>
      </div>
    </footer>
  )
}
