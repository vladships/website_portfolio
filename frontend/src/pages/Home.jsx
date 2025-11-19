import { useApi } from '../hooks/useApi'
import LoadingSpinner from '../components/LoadingSpinner'
import ProjectCard from '../components/ProjectCard'
import SkillBadge from '../components/SkillBadge'
import { Github, Linkedin, Mail, MapPin, Briefcase, Star, Code2, TrendingUp } from 'lucide-react'

export default function Home() {
  const { data: content, loading, error } = useApi('/api/content')

  if (loading) return <LoadingSpinner />
  if (error) return <div className="text-center py-20 text-red-600">Error loading content: {error}</div>
  if (!content) return null

  const { about, projects, ai_builds, linkedin_highlights, github_repos } = content

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="gradient-bg pt-20 pb-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-slide-up">
              <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white leading-tight">
                Hi, I'm{' '}
                <span className="bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
                  {about.name}
                </span>
              </h1>
              <p className="text-2xl md:text-3xl text-gray-700 dark:text-gray-300 font-medium">
                {about.title}
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
                {about.bio}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a href="#contact" className="btn-primary text-center">
                  Get In Touch
                </a>
                <a href="#projects" className="btn-secondary text-center">
                  View My Work
                </a>
              </div>
              <div className="flex items-center space-x-6 pt-4">
                <a href={`mailto:${about.email}`} className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  <Mail className="w-6 h-6" />
                </a>
                <a href="https://github.com/vlad" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  <Github className="w-6 h-6" />
                </a>
                <a href="https://linkedin.com/in/vlad" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
                  <Linkedin className="w-6 h-6" />
                </a>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-purple-400 rounded-full blur-3xl opacity-30 animate-pulse"></div>
                <img
                  src={about.avatar_url}
                  alt={about.name}
                  className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-8 border-white dark:border-gray-800 shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title">About Me</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              <MapPin className="inline w-5 h-5 mr-2" />
              {about.location}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Skills */}
            <div className="card">
              <h3 className="text-2xl font-bold mb-6 flex items-center text-gray-900 dark:text-white">
                <Code2 className="w-6 h-6 mr-2 text-primary-600" />
                Technical Skills
              </h3>
              <div className="flex flex-wrap gap-3">
                {about.skills.map((skill) => (
                  <SkillBadge key={skill} skill={skill} />
                ))}
              </div>
            </div>

            {/* Interests */}
            <div className="card">
              <h3 className="text-2xl font-bold mb-6 flex items-center text-gray-900 dark:text-white">
                <Star className="w-6 h-6 mr-2 text-primary-600" />
                Interests
              </h3>
              <div className="flex flex-wrap gap-3">
                {about.interests.map((interest) => (
                  <SkillBadge key={interest} skill={interest} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title">Featured Projects</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Check out some of my recent work
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* AI Builds Section */}
      <section id="ai-builds" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title">AI Builds</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Exploring the frontier of artificial intelligence
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {ai_builds.map((build) => (
              <ProjectCard key={build.id} project={build} />
            ))}
          </div>
        </div>
      </section>

      {/* LinkedIn Highlights */}
      <section className="py-20 px-4 bg-gray-50 dark:bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title">Professional Experience</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              My journey in tech
            </p>
          </div>

          <div className="space-y-6 max-w-4xl mx-auto">
            {linkedin_highlights.map((highlight, index) => (
              <div key={index} className="card hover:scale-102 transition-transform">
                <div className="flex items-start">
                  <div className="p-3 bg-primary-100 dark:bg-primary-900 rounded-lg mr-4">
                    <Briefcase className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                      {highlight.title}
                    </h3>
                    <p className="text-primary-600 dark:text-primary-400 font-medium mb-2">
                      {highlight.company} • {highlight.date}
                    </p>
                    <p className="text-gray-600 dark:text-gray-400">
                      {highlight.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GitHub Repos */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-title">Open Source Contributions</h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Popular repositories and contributions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {github_repos.map((repo, index) => (
              <a
                key={index}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card hover:scale-105 transition-transform"
              >
                <div className="flex items-start justify-between mb-3">
                  <Github className="w-8 h-8 text-gray-700 dark:text-gray-300" />
                  <div className="flex items-center text-yellow-500">
                    <Star className="w-4 h-4 mr-1" fill="currentColor" />
                    <span className="font-semibold">{repo.stars}</span>
                  </div>
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {repo.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm">
                  {repo.description}
                </p>
                <div className="flex items-center text-sm">
                  <span className="w-3 h-3 bg-primary-600 rounded-full mr-2"></span>
                  <span className="text-gray-600 dark:text-gray-400">{repo.language}</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 gradient-bg">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="section-title mb-6">Let's Work Together</h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
            I'm always interested in hearing about new projects and opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={`mailto:${about.email}`} className="btn-primary inline-flex items-center justify-center">
              <Mail className="w-5 h-5 mr-2" />
              Send Email
            </a>
            <a href="https://linkedin.com/in/vlad" target="_blank" rel="noopener noreferrer" className="btn-secondary inline-flex items-center justify-center">
              <Linkedin className="w-5 h-5 mr-2" />
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
