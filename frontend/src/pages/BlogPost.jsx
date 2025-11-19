import { useParams, Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import axios from 'axios'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import LoadingSpinner from '../components/LoadingSpinner'
import { Calendar, Clock, Tag, ArrowLeft } from 'lucide-react'
import { API_BASE_URL } from '../hooks/useApi'

export default function BlogPost() {
  const { postId } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true)
        const response = await axios.get(`${API_BASE_URL}/api/blog/${postId}`)
        setPost(response.data)
        setError(null)
      } catch (err) {
        setError(err.message)
        console.error('Error fetching blog post:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchPost()
  }, [postId])

  if (loading) return <LoadingSpinner />
  if (error) return (
    <div className="max-w-4xl mx-auto px-4 py-20">
      <div className="card text-center">
        <p className="text-red-600 mb-4">Error loading blog post: {error}</p>
        <Link to="/blog" className="btn-primary inline-block">
          Back to Blog
        </Link>
      </div>
    </div>
  )
  if (!post) return null

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Back Button */}
        <Link
          to="/blog"
          className="inline-flex items-center text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Blog
        </Link>

        {/* Post Header */}
        <article className="card animate-slide-up">
          <header className="mb-8 pb-8 border-b border-gray-200 dark:border-gray-700">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-gray-600 dark:text-gray-400 mb-4">
              <span className="flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                {new Date(post.date).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </span>
              <span className="flex items-center">
                <Clock className="w-4 h-4 mr-2" />
                {post.read_time} min read
              </span>
              <span className="text-gray-500 dark:text-gray-500">•</span>
              <span>By {post.author}</span>
            </div>

            {/* Tags */}
            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="flex items-center text-sm bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 px-3 py-1 rounded-full"
                  >
                    <Tag className="w-3 h-3 mr-1" />
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </header>

          {/* Post Content */}
          <div
            className="markdown-content prose prose-lg dark:prose-invert max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>

        {/* Share & Navigate */}
        <div className="mt-12 flex justify-between items-center">
          <Link
            to="/blog"
            className="btn-secondary inline-flex items-center"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            All Posts
          </Link>
          <div className="text-gray-600 dark:text-gray-400">
            Thanks for reading!
          </div>
        </div>
      </div>
    </div>
  )
}
