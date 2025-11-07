import React, {useState} from 'react'
import { Link, NavLink } from 'react-router-dom'

export default function Header(){
  const [open, setOpen] = useState(false)
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="text-xl font-extrabold text-primary">Buildora Web Studio</Link>
            <span className="ml-3 text-sm text-gray-500">Shivam Kumar</span>
          </div>

          <nav className="hidden md:flex space-x-6 items-center">
            <NavLink to="/" className={({isActive}) => isActive? 'text-primary font-semibold':'text-gray-700'}>Home</NavLink>
            <NavLink to="/services" className={({isActive}) => isActive? 'text-primary font-semibold':'text-gray-700'}>Services</NavLink>
            <NavLink to="/portfolio" className={({isActive}) => isActive? 'text-primary font-semibold':'text-gray-700'}>Portfolio</NavLink>
            <NavLink to="/about" className={({isActive}) => isActive? 'text-primary font-semibold':'text-gray-700'}>About</NavLink>
            <NavLink to="/contact" className={({isActive}) => isActive? 'text-primary font-semibold':'text-gray-700'}>Contact</NavLink>
            <a href="mailto:buildorawebstudio@gmail.com" className="ml-4 inline-block bg-primary text-white px-4 py-2 rounded hover:opacity-95">Get a Free Quote</a>
          </nav>

          <div className="md:hidden">
            <button onClick={()=>setOpen(!open)} className="p-2 rounded-md text-gray-700 hover:bg-gray-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t">
          <div className="px-4 pt-4 pb-6 space-y-3">
            <NavLink to="/" onClick={()=>setOpen(false)} className="block">Home</NavLink>
            <NavLink to="/services" onClick={()=>setOpen(false)} className="block">Services</NavLink>
            <NavLink to="/portfolio" onClick={()=>setOpen(false)} className="block">Portfolio</NavLink>
            <NavLink to="/about" onClick={()=>setOpen(false)} className="block">About</NavLink>
            <NavLink to="/contact" onClick={()=>setOpen(false)} className="block">Contact</NavLink>
            <a href="mailto:buildorawebstudio@gmail.com" className="block mt-2 bg-primary text-white text-center py-2 rounded">Get a Free Quote</a>
          </div>
        </div>
      )}
    </header>
  )
}
