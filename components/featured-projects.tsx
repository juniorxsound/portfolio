import React, { useMemo } from 'react'
import Link from 'next/link'
import { Project } from '@/types'
import { ProjectCard } from './project-card'
import { ProjectGrid } from './project-grid'
import { Button } from './ui/button'

interface FeaturedProjectsProps {
  projects: Project[]
  limit?: number
}

export function FeaturedProjects({
  projects,
  limit = 6,
}: FeaturedProjectsProps) {
  const featuredProjects = useMemo(
    () =>
      projects
        .filter((project) => project.frontmatter.featured)
        .slice(0, limit),
    [projects, limit]
  )

  return (
    <div className="space-y-10">
      <h2 className="text-2xl font-bold">Projects</h2>
      <ProjectGrid>
        {featuredProjects.map((project) => (
          <ProjectCard
            key={project.frontmatter.path || 'unknown'}
            project={project.frontmatter}
            className="col-span-1"
          />
        ))}
      </ProjectGrid>

      {/* View All Button */}
      {projects.length > limit && (
        <div className="text-left">
          <Button asChild>
            <Link href="/projects">View All Projects</Link>
          </Button>
        </div>
      )}
    </div>
  )
}
