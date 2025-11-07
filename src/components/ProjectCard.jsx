import React from 'react'

export default function ProjectCard({title, description, tools, image, link}){
  return (
    <div className="border rounded-lg overflow-hidden bg-white">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h4 className="font-semibold">{title}</h4>
        <p className="text-sm text-gray-600 mt-1">{description}</p>
        <div className="text-xs text-gray-500 mt-3">Tools: {tools}</div>
        <div className="mt-4">
          {link && <a href={link} target="_blank" rel="noreferrer" className="text-primary text-sm">View Project →</a>}
        </div>
      </div>
    </div>
  )
}
