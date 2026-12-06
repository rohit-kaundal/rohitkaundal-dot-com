import React from 'react'
import SecurityHero from '../components/SecurityHero'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import Blueprint from '../components/Blueprint'
import LevelLoad from '../components/LevelLoad'
import FortessLab from '../components/instruments/FortessLab'
import { Chapter, HackerCamChapter } from '../components/Lab'
import Evolution from '../components/Evolution'
import Thread from '../components/Thread'
import { Link } from '../router'
import { projects } from '../data/projects'
import { AIFORTESS_URL, SOCIAL } from '../data/site'

/*
 * /security: the technical security laboratory. Builder first: products,
 * tools and experiments, then the engineering background they come from.
 * No services, no pricing.
 */

const fortess = projects.find((p) => p.id === 'fortess')

// What AIFortess builds, as its own site lists it.
const aifortess = [
  ['AI agents for security work', 'Exposure & threat intel, vulnerability prioritisation, compliance evidence, AI agent security and SOC investigation. A person approves anything consequential.'],
  ['Assessor', 'An ISO/IEC 42001 audit workspace for AI governance assessments.'],
  ['Vertias AI', 'A zero-trust authorization layer between AI agents and the tools they call. In build.'],
  ['Fortess Files', 'The AI security game, below.'],
]

// Technical interests, each with where the experience comes from.
const engineering = [
  ['Offensive security & penetration testing', 'Web application and network testing, source code review and malware analysis since 2011: at Secpanel, as co-founder and CISO of Ankhorus, and for a decade running Vassago Consultancy.'],
  ['Cloud security · AWS, Azure & GCP', 'Cloud misconfiguration testing, a cloud-based host intrusion detection system, and agent tooling that drives real cloud infrastructure.'],
  ['Kubernetes security', 'Kubernetes misconfiguration testing, and k8s-scanner: checks clusters against the CIS Kubernetes Benchmark and NIST SP 800-190.'],
  ['DevSecOps', 'Built and run the SOC platform and DevSecOps lifecycle at QualSights; brought static analysis and IaC scanning into product pipelines at IKEA.'],
  ['AI agent security', 'AI red teaming against the OWASP LLM Top 10, and Vertias: every tool call an agent makes is allowed, blocked or escalated to a person.'],
  ['Security architecture', 'Design decisions written down and defended: MCP-layer interception, Cedar policies, fail closed, hash-chained audit logs.'],
  ['Security automation', 'AI agents that take the tedious security work, with a human approving the consequential parts.'],
  ['AI governance', 'ISO/IEC 42001 and 27001 credentials, and Assessor, a workspace built for AI management system audits.'],
]

const oss = [
  {
    name: 'k8s-scanner',
    body: 'Kubernetes misconfiguration scanner in Go. CIS Kubernetes Benchmark and NIST SP 800-190; rules in JSON, so new checks need no code.',
    href: 'https://github.com/rohit-kaundal/k8s-scanner',
  },
  {
    name: 'digitalocean-mcp-server',
    body: 'An MCP server in Go that gives AI agents 48 tools across seven DigitalOcean services, from droplets and firewalls to Kubernetes.',
    href: 'https://github.com/rohit-kaundal/digitalocean-mcp-server',
  },
]

const FortessFeature = () => (
  <article id="fortess" className="scroll-mt-24 grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
    <LevelLoad index={fortess.index} name={fortess.name} />
    <Reveal className="lg:col-span-5 space-y-6">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <span className="label">{fortess.kind}</span>
      </div>
      <h3 className="text-4xl lg:text-5xl font-light text-veil">Fortess Files</h3>
      <div className="flex flex-wrap gap-3">
        <span className="label !text-rahu-void bg-varuna px-2.5 py-1">Free to play</span>
        <span className="label border border-rahu-border px-2.5 py-1">Plays in your browser</span>
        <span className="label border border-rahu-border px-2.5 py-1">Nothing to install</span>
      </div>
      <p className="text-xl lg:text-2xl font-light text-veil/90 leading-snug">
        An interactive AI security game that teaches security and governance
        through practical challenges. You break each system first, then defend it.
      </p>
      <p className="text-base text-saturn leading-relaxed">{fortess.what}</p>

      <div>
        <p className="label mb-3">What you learn by doing</p>
        <ul className="border-t border-rahu-border">
          {fortess.topics.map(([topic, where]) => (
            <li key={topic} className="flex items-baseline justify-between gap-4 py-2.5 border-b border-rahu-border">
              <span className="text-veil/90">{topic}</span>
              <span className="font-mono text-[0.68rem] text-saturn-dim whitespace-nowrap">{where}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="font-mono text-xs text-saturn-dim leading-relaxed">
        Built on {fortess.frameworks.join(' · ')}
      </p>
      <div className="flex flex-wrap items-center gap-x-7 gap-y-3 pt-2">
        <a
          href="https://fortessfiles.app"
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 px-5 py-2.5 bg-varuna text-rahu-void font-medium hover:bg-varuna-bright transition-colors duration-200"
        >
          Play Fortess Files <span aria-hidden="true">↗</span>
        </a>
        <a href="https://aifortess.com/fortess-files" target="_blank" rel="noopener noreferrer" className="link-arrow">
          About the game <span aria-hidden="true">↗</span>
        </a>
      </div>
    </Reveal>
    <Blueprint className="lg:col-span-7" delay={0.08} tag="viewport / fortess">
      <dl className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-rahu-border border border-rahu-border mb-6">
        {[
          ['17', 'AI incidents'],
          ['2', 'wings'],
          ['21', 'badges'],
          ['91', 'codex entries'],
        ].map(([n, l]) => (
          <div key={l} className="px-4 py-3 bg-rahu-void">
            <dt className="sr-only">{l}</dt>
            <dd>
              <span className="block text-2xl font-light text-veil tabular-nums">{n}</span>
              <span className="label !text-[0.6rem]">{l}</span>
            </dd>
          </div>
        ))}
      </dl>
      <FortessLab />
      <p className="mt-4 text-xs text-saturn-dim">
        A working model of the Floor 1 defense lab, with the same attack suite as
        the game. Try to block every attack without turning away a real customer.
      </p>
    </Blueprint>
  </article>
)

const Security = () => (
  <>
    <SecurityHero />

    {/* 01 · AIFortess */}
    <section id="aifortess" className="relative px-6 lg:px-10 py-28 lg:py-36 scroll-mt-16">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          number="01"
          eyebrow="AIFortess · my company"
          lede="I founded AIFortess in Dubai in December 2025 to build AI-powered security products, AI security and security automation of my own."
        >
          Security work done by agents, <span className="voice text-varuna">approved</span> by people.
        </SectionHeading>
        <Reveal className="grid md:grid-cols-2 gap-px bg-rahu-border border border-rahu-border mb-10">
          {aifortess.map(([name, body]) => (
            <div key={name} className="bg-rahu-void p-6 lg:p-8">
              <p className="text-xl font-light text-veil mb-2">{name}</p>
              <p className="text-sm text-saturn leading-relaxed">{body}</p>
            </div>
          ))}
        </Reveal>
        <Reveal>
          <a href={AIFORTESS_URL} target="_blank" rel="noopener noreferrer" className="link-arrow">
            aifortess.com <span aria-hidden="true">↗</span>
          </a>
        </Reveal>
      </div>
    </section>

    {/* 02 · Products */}
    <section id="products" className="relative px-6 lg:px-10 py-28 lg:py-36 border-t border-rahu-border scroll-mt-16">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          number="02"
          eyebrow="Products · in the lab"
          lede="Each one below is a working model of how the real thing behaves, so you can try it instead of reading about it."
        >
          Things you can <span className="voice text-varuna">break.</span>
        </SectionHeading>
        <div className="space-y-32 lg:space-y-44">
          <FortessFeature />
          <Chapter id="assessor" flip />
          <Chapter id="vertias" />
        </div>
      </div>
    </section>

    {/* 03 · Security engineering */}
    <section id="engineering" className="relative px-6 lg:px-10 py-28 lg:py-36 border-t border-rahu-border scroll-mt-16">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          number="03"
          eyebrow="Security engineering"
          lede="The areas I build in and keep returning to, and where the experience comes from."
        >
          Engineering, not <span className="voice text-varuna">paperwork.</span>
        </SectionHeading>
        <Reveal as="ol" className="grid md:grid-cols-2 border-t border-rahu-border">
          {engineering.map(([area, body], i) => (
            <li
              key={area}
              className={`grid grid-cols-[2.5rem_1fr] gap-4 py-7 border-b border-rahu-border ${i % 2 === 0 ? 'md:pr-10' : 'md:pl-10 md:border-l'}`}
            >
              <span className="font-mono text-xs text-varuna/70 pt-1.5">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <p className="text-xl font-light text-veil mb-2">{area}</p>
                <p className="text-sm text-saturn leading-relaxed">{body}</p>
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>

    {/* 04 · Experiments */}
    <section id="experiments" className="relative px-6 lg:px-10 py-28 lg:py-36 border-t border-rahu-border scroll-mt-16">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          number="04"
          eyebrow="Experiments · tools · open source"
          lede="Smaller builds and side experiments. Some became tools other people use; some were just to find out."
        >
          Built to find <span className="voice text-varuna">out.</span>
        </SectionHeading>

        <Reveal className="grid md:grid-cols-2 gap-6 mb-32 lg:mb-44">
          {oss.map((o) => (
            <a
              key={o.name}
              href={o.href}
              target="_blank"
              rel="noopener noreferrer"
              className="panel group block p-7 hover:bg-rahu-hover transition-colors duration-200"
            >
              <p className="label !text-varuna mb-3">Open source · Go</p>
              <p className="text-2xl font-light text-veil mb-3 font-mono">{o.name}</p>
              <p className="text-sm text-saturn leading-relaxed mb-5">{o.body}</p>
              <span className="link-arrow text-sm">
                GitHub <span aria-hidden="true">↗</span>
              </span>
            </a>
          ))}
        </Reveal>

        <div className="space-y-32 lg:space-y-44">
          <Chapter id="handler" flip />
          <HackerCamChapter />
        </div>

        <Reveal className="mt-20">
          <a href={SOCIAL.github} target="_blank" rel="noopener noreferrer" className="link-arrow">
            Everything public is on GitHub <span aria-hidden="true">↗</span>
          </a>
        </Reveal>
      </div>
    </section>

    {/* 05 · 06 · Background and principles */}
    <Evolution />
    <Thread />

    <section className="px-6 lg:px-10 py-24 border-t border-rahu-border">
      <Reveal className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <p className="text-3xl lg:text-4xl font-light text-veil max-w-2xl">
          Working on something in this world? <span className="voice text-varuna">Let&apos;s talk.</span>
        </p>
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          <Link to="/#contact" className="link-arrow">
            Get in touch <span aria-hidden="true">→</span>
          </Link>
          <Link to="/games" className="link-arrow !text-ember-bright hover:!text-ember">
            Visit World 02: games <span aria-hidden="true">→</span>
          </Link>
        </div>
      </Reveal>
    </section>
  </>
)

export default Security
