import type { Metadata } from 'next'

import { Container } from '@/components/container'
import { Hero } from '@/components/hero'
import { ProjectCard } from '@/components/project-card'
import { ProjectGrid } from '@/components/project-grid'
import { timesProjects } from '@/content/times-projects'
import { PORTFOLIO_HERO_VIDEO_SOURCES } from '@/lib/constants'
import { getProjects } from '@/lib/content'

const timesOrigin = 'https://www.nytimes.com'
const title = 'The New York Times - Or Fleisher'
const description =
  'Interactive stories and graphics I worked on at The New York Times.'

export const metadata: Metadata = {
  title,
  description,
  robots: { index: false },
  alternates: { canonical: '/times' },
  openGraph: { title, description, url: '/times' },
  twitter: { title, description },
}

export default async function TimesPage() {
  const projects = await getProjects()
  const giftLinks = new Map<string, string>()

  for (const { frontmatter } of projects) {
    for (const [label, href] of frontmatter.links ?? []) {
      if (label !== 'nytimes.com') continue

      const url = new URL(href)
      if (
        url.origin === timesOrigin &&
        url.searchParams.has('unlocked_article_code')
      ) {
        giftLinks.set(url.pathname, href)
      }
    }
  }

  return (
    <>
      <Hero
        title="The New York Times"
        height="sm"
        background="accent"
        videoSources={PORTFOLIO_HERO_VIDEO_SOURCES}
        className="text-balance"
      />
      <Container>
        <section aria-labelledby="times-projects">
          <h2 id="times-projects" className="sr-only">
            Projects
          </h2>
          <ProjectGrid>
            {timesProjects.map(({ path, title, thumbnail, giftUrl }) => (
              <ProjectCard
                key={path}
                project={{ title, thumbnail }}
                href={
                  giftUrl ??
                  giftLinks.get(path) ??
                  new URL(path, timesOrigin).href
                }
                className="col-span-1"
              />
            ))}
          </ProjectGrid>
        </section>
      </Container>
    </>
  )
}
