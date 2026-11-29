import React from 'react'

/*
 * An editor-style inspector for a project. Every value is read straight from
 * src/data/projects.js: no invented stats.
 */
const Inspector = ({ project }) => {
  const rows = [
    ['object', project.id],
    ['type', project.kind],
    ['state', project.status.label],
    ['components', String(project.capabilities.length).padStart(2, '0')],
    ['source', project.repo.public ? 'public' : 'private'],
  ]
  return (
    <dl className="border border-rahu-border bg-rahu-abyss/60 font-mono text-[0.68rem] leading-relaxed">
      <div className="flex items-center justify-between px-3 py-1.5 border-b border-rahu-border">
        <dt className="label !text-[0.6rem] !tracking-[0.16em]">Inspector</dt>
        <dd className="text-saturn-dim">#{project.index}</dd>
      </div>
      {rows.map(([k, v]) => (
        <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3 px-3 py-1 border-b border-rahu-border/60 last:border-b-0">
          <dt className="text-saturn-dim">{k}</dt>
          <dd className={k === 'state' ? (project.status.tone === 'build' ? 'text-signal' : 'text-varuna') : 'text-veil/80'}>{v}</dd>
        </div>
      ))}
    </dl>
  )
}

export default Inspector
