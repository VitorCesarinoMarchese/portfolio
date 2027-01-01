import { getLocalizedText, projects, type ProjectArea } from '../data/portfolioContent.ts'
import type { AppViewProps } from './PortfolioViews.tsx'
import { ProjectEvidence } from './ProjectEvidence.tsx'
import { ProjectMedia } from './ProjectMedia.tsx'
import { setProjectFocus, useProjectFocus } from '../hooks/useProjectFocus.ts'

const projectOrder = ['chat-terminal', 'portfolio', 'cloudy', 'plumcrate']
const projectAreas: ProjectArea[] = ['web', 'systems']

export function ProjectGallery({ locale, translate }: AppViewProps) {
  const focus = useProjectFocus()
  const areas: ProjectArea[] = focus === 'systems' ? ['systems', 'web'] : ['web', 'systems']

  return (
    <div className="project-gallery">
      <header className="project-intro">
        <h2>{translate('projects.heading')}</h2>
        <p>{translate('projects.description')}</p>
        <div className="project-focus-nav" role="group" aria-label={translate('site.projectFocus')}>
          {projectAreas.map((area) => <button key={area} type="button" onClick={() => setProjectFocus(area)} aria-pressed={focus === area}>{translate(`site.${area}Work`)}</button>)}
        </div>
      </header>
      {areas.map((area) => (
        <section className="project-group" key={area} aria-labelledby={`${area}-heading`}>
          <h3 id={`${area}-heading`}>{translate(`site.${area}Work`)}</h3>
          {projects.filter((project) => project.area === area).sort((a, b) => projectOrder.indexOf(a.id) - projectOrder.indexOf(b.id)).map((project) => (
            <article key={project.id} className="project-entry" id={`project-${project.id}`}>
              <div className="project-copy">
                <h4 className="project-title">{getLocalizedText(project.title, locale)}</h4>
                {project.status ? <p className="project-status">{getLocalizedText(project.status, locale)}</p> : null}
                <p className="project-summary">{getLocalizedText(project.description, locale)}</p>
                <div className="project-actions">
                  <a href={project.repoUrl} target="_blank" rel="noreferrer" className="project-primary-link">{translate('projects.source')}</a>
                  {project.liveUrl ? <a href={project.liveUrl} target="_blank" rel="noreferrer" className="project-secondary-link">{project.liveLinkLabel ? getLocalizedText(project.liveLinkLabel, locale) : translate('projects.demo')}</a> : null}
                </div>
                <ul className="project-stack">{project.stack.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
              <ProjectMedia projectId={project.id} locale={locale} />
              <details className="project-description">
                <summary>{translate('site.projectDetails')}</summary>
                <p className="project-detail">{getLocalizedText(project.details, locale)}</p>
                <ProjectEvidence projectId={project.id} locale={locale} />
              </details>
            </article>
          ))}
        </section>
      ))}
    </div>
  )
}
