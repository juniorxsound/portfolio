'use client'

import React from 'react'
import Link from 'next/link'
import type { Project } from '@/types'
import { Card } from '@/components/ui/card'
import Image, { type StaticImageData } from 'next/image'
import { BadgeLogo } from '@/components/badge-logo'

interface ProjectCardProps {
  project: Pick<
    Project['frontmatter'],
    'path' | 'title' | 'tags' | 'animatedThumbnail' | 'badge'
  > & { thumbnail?: StaticImageData | string }
  href?: string
  className?: string
}

export function ProjectCard({ project, href, className }: ProjectCardProps) {
  const [hasHovered, setHasHovered] = React.useState(false)
  const tags = Array.isArray(project.tags) ? project.tags.join(' / ') : ''

  const handleMouseEnter = () => {
    if (window.matchMedia('(hover: hover)').matches) {
      setHasHovered(true)
    }
  }

  return (
    <div className={className}>
      <Card className="h-full border-0 bg-transparent p-0 shadow-none group">
        <Link
          href={href ?? `/projects/${project.path?.replace(/^\//, '') ?? ''}`}
          className="block"
          onMouseEnter={handleMouseEnter}
        >
          <div className="portfolio-mosaic-media relative overflow-hidden rounded-2xl bg-muted">
            {project.thumbnail && (
              <Image
                src={project.thumbnail}
                alt=""
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                placeholder={
                  typeof project.thumbnail !== 'string' &&
                  project.thumbnail.blurDataURL
                    ? 'blur'
                    : 'empty'
                }
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            )}
            {hasHovered && project.animatedThumbnail && (
              <Image
                src={project.animatedThumbnail}
                alt=""
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                unoptimized
                className="object-cover opacity-0 transition-opacity duration-200 group-hover:opacity-100 motion-reduce:hidden"
              />
            )}
            {project.badge && (
              <div className="absolute left-4 top-4 flex items-center justify-center gap-1 rounded-full bg-background/90 px-2.5 py-1 backdrop-blur-sm">
                <BadgeLogo src={project.badge} alt="Project badge" />
              </div>
            )}
            <div className="portfolio-mosaic-copy">
              <h3 className="text-lg font-normal tracking-tight">
                {project.title || 'Untitled Project'}
              </h3>
              {tags && (
                <div className="portfolio-mosaic-meta mt-1 text-sm">{tags}</div>
              )}
            </div>
          </div>
        </Link>
      </Card>
    </div>
  )
}
