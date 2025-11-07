import React from 'react'
import projects from '../data/projects'
import ProjectCard from '../components/ProjectCard'

export default function Portfolio(){
  return (
    <div className="py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold">Portfolio</h2>
        <p className="mt-2 text-gray-600">Selected projects I have worked on.</p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(p=> (
            <ProjectCard key={p.id} {...p} />
          ))}
        </div>
      </div>
    </div>
  )
}
