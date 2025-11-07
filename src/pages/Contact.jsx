import React from 'react'
import ContactForm from '../components/ContactForm'

export default function Contact(){
  return (
    <div className="py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold">Contact</h2>
          <p className="mt-2 text-gray-600">Let's discuss your project. Fill the form and I'll get back shortly.</p>

          <div className="mt-6">
            <ContactForm />
          </div>

          <div className="mt-8 text-sm text-gray-600">
            <p>Email: <a className="text-primary" href="mailto:buildorawebstudio@gmail.com">buildorawebstudio@gmail.com</a></p>
            <p className="mt-2">WhatsApp: <a className="text-primary" href="https://wa.me/9368904498" target="_blank" rel="noreferrer">Chat on WhatsApp</a></p>
            <div className="mt-4 flex space-x-3">
              <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="text-gray-600">LinkedIn</a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="text-gray-600">GitHub</a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-gray-600">Instagram</a>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 p-6 rounded">
          <h4 className="font-semibold">Quick Info</h4>
          <p className="mt-2 text-sm text-gray-600">Based in Agra • Freelance Web & App Developer</p>
          <ul className="mt-4 text-sm text-gray-600 space-y-2">
            <li>Website Design & Development</li>
            <li>App Development (Flutter)</li>
            <li>E-commerce Platforms</li>
            <li>SEO & Maintenance</li>
          </ul>

          <div className="mt-6">
            <a href="https://wa.me/9368904498" target="_blank" rel="noreferrer" className="inline-block bg-green-500 text-white px-4 py-2 rounded">Chat on WhatsApp</a>
          </div>
        </div>
      </div>
    </div>
  )
}
