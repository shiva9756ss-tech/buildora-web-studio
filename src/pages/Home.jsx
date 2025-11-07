import React, {useEffect} from 'react'
import { Link } from 'react-router-dom'
import ProjectCard from '../components/ProjectCard'
import projects from '../data/projects'

function useInView(){
  useEffect(()=>{
    const obs = new IntersectionObserver((entries)=>{
      entries.forEach(e=>{
        if(e.isIntersecting) e.target.classList.add('in-view')
      })
    }, {threshold:0.12})
    document.querySelectorAll('.fade-up').forEach(el=>obs.observe(el))
    return ()=>obs.disconnect()
  },[])
}

export default function Home(){
  useInView()
  return (
    <div>
      <section className="bg-white py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight">Buildora Web Studio</h1>
              <p className="mt-4 text-xl text-gray-700">We build websites and apps that help your business grow.</p>

              <p className="mt-6 text-gray-600">I'm Shivam Kumar — a freelance web & app developer based in Agra. I design and develop clean, fast, and user-friendly websites and mobile apps for small and medium businesses.</p>

              <div className="mt-6 flex items-center space-x-4">
                <Link to="/contact" className="bg-primary text-white px-5 py-3 rounded">Get a Free Quote</Link>
                <Link to="/portfolio" className="text-primary border border-primary px-4 py-3 rounded">View Portfolio</Link>
              </div>
            </div>

            <div className="fade-up">
              <div className="bg-gray-50 border rounded-lg p-6">
                <h3 className="font-semibold">Featured Projects</h3>
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {projects.slice(0,3).map(p=> (
                    <ProjectCard key={p.id} {...p} />
                  ))}
                </div>
                <div className="mt-4">
                  <Link to="/portfolio" className="text-primary">See all projects →</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="fade-up bg-white p-6 rounded-lg">
              <h4 className="font-semibold">Website Design & Development</h4>
              <p className="mt-2 text-sm text-gray-600">Custom responsive websites built with performance and SEO in mind.</p>
            </div>
            <div className="fade-up bg-white p-6 rounded-lg">
              <h4 className="font-semibold">App Development (Flutter)</h4>
              <p className="mt-2 text-sm text-gray-600">Cross-platform mobile apps using Flutter for fast delivery and native feel.</p>
            </div>
            <div className="fade-up bg-white p-6 rounded-lg">
              <h4 className="font-semibold">E-commerce & SEO</h4>
              <p className="mt-2 text-sm text-gray-600">E-commerce stores with SEO and conversion-focused UI.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
