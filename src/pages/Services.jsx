import React from 'react'
import ServiceCard from '../components/ServiceCard'

export default function Services(){
  const services = [
    {id:1, icon:'🌐', title:'Website Design & Development', description:'Custom responsive websites, landing pages, and web apps.'},
    {id:2, icon:'📱', title:'App Development (Flutter)', description:'Cross-platform mobile apps built with Flutter.'},
    {id:3, icon:'🛒', title:'E-commerce Websites', description:'Shopify/Custom e-commerce with payment integration.'},
    {id:4, icon:'🔍', title:'SEO Optimization', description:'On-page SEO, performance optimization, and best practices.'},
    {id:5, icon:'🛠️', title:'Website Maintenance', description:'Ongoing support, updates, and security monitoring.'}
  ]

  function requestQuote(){
    window.location.href = '/contact'
  }

  return (
    <div className="py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold">Services</h2>
        <p className="mt-2 text-gray-600">End-to-end services to build and grow your online presence.</p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(s=> (
            <ServiceCard key={s.id} icon={s.icon} title={s.title} description={s.description} onRequest={requestQuote} />
          ))}
        </div>
      </div>
    </div>
  )
}
