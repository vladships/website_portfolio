"""
Vlad Portfolio - FastAPI Backend
Auto-generates portfolio content with support for projects, blog posts, and integrations.
"""
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import json
import os
from pathlib import Path
import markdown
from datetime import datetime

app = FastAPI(
    title="Vlad Portfolio API",
    description="Backend API for Vlad's portfolio website",
    version="1.0.0"
)

# CORS middleware to allow frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Data file paths
DATA_DIR = Path(__file__).parent / "data"
CONTENT_FILE = DATA_DIR / "content.json"
BLOG_DIR = DATA_DIR / "blog"

# Pydantic models
class Project(BaseModel):
    id: str
    title: str
    description: str
    technologies: List[str]
    github_url: Optional[str] = None
    live_url: Optional[str] = None
    image_url: Optional[str] = None
    category: str
    featured: bool = False

class BlogPost(BaseModel):
    id: str
    title: str
    excerpt: str
    content: str
    date: str
    author: str
    tags: List[str]
    read_time: int

class AboutSection(BaseModel):
    name: str
    title: str
    bio: str
    email: str
    location: str
    avatar_url: Optional[str] = None
    skills: List[str]
    interests: List[str]

class LinkedInHighlight(BaseModel):
    title: str
    company: str
    date: str
    description: str

class GitHubRepo(BaseModel):
    name: str
    description: str
    stars: int
    language: str
    url: str

class PortfolioContent(BaseModel):
    about: AboutSection
    projects: List[Project]
    ai_builds: List[Project]
    linkedin_highlights: List[LinkedInHighlight]
    github_repos: List[GitHubRepo]

# Helper functions
def load_content() -> Dict[str, Any]:
    """Load portfolio content from JSON file"""
    try:
        with open(CONTENT_FILE, 'r') as f:
            return json.load(f)
    except FileNotFoundError:
        raise HTTPException(status_code=500, detail="Content file not found")
    except json.JSONDecodeError:
        raise HTTPException(status_code=500, detail="Invalid content JSON")

def load_blog_posts() -> List[Dict[str, Any]]:
    """Load all blog posts from markdown files"""
    posts = []

    if not BLOG_DIR.exists():
        return posts

    for md_file in BLOG_DIR.glob("*.md"):
        try:
            with open(md_file, 'r') as f:
                content = f.read()

            # Parse frontmatter (simple implementation)
            parts = content.split('---', 2)
            if len(parts) >= 3:
                frontmatter_text = parts[1]
                markdown_content = parts[2].strip()
            else:
                frontmatter_text = ""
                markdown_content = content

            # Parse frontmatter
            frontmatter = {}
            for line in frontmatter_text.strip().split('\n'):
                if ':' in line:
                    key, value = line.split(':', 1)
                    key = key.strip()
                    value = value.strip()
                    if key == 'tags':
                        frontmatter[key] = [tag.strip() for tag in value.split(',')]
                    else:
                        frontmatter[key] = value

            # Convert markdown to HTML
            html_content = markdown.markdown(markdown_content, extensions=['fenced_code', 'tables'])

            # Extract excerpt (first paragraph)
            excerpt = markdown_content.split('\n\n')[0][:200] + '...'

            # Calculate read time (approx 200 words per minute)
            word_count = len(markdown_content.split())
            read_time = max(1, word_count // 200)

            post = {
                'id': md_file.stem,
                'title': frontmatter.get('title', md_file.stem.replace('-', ' ').title()),
                'excerpt': frontmatter.get('excerpt', excerpt),
                'content': html_content,
                'date': frontmatter.get('date', datetime.now().strftime('%Y-%m-%d')),
                'author': frontmatter.get('author', 'Vlad'),
                'tags': frontmatter.get('tags', []),
                'read_time': int(frontmatter.get('read_time', read_time))
            }
            posts.append(post)
        except Exception as e:
            print(f"Error loading blog post {md_file}: {e}")
            continue

    # Sort by date (newest first)
    posts.sort(key=lambda x: x['date'], reverse=True)
    return posts

# API Endpoints

@app.get("/")
async def root():
    """API root endpoint"""
    return {
        "message": "Vlad Portfolio API",
        "version": "1.0.0",
        "endpoints": {
            "content": "/api/content",
            "about": "/api/about",
            "projects": "/api/projects",
            "ai-builds": "/api/ai-builds",
            "linkedin": "/api/linkedin",
            "github": "/api/github",
            "blog": "/api/blog",
            "blog_post": "/api/blog/{post_id}"
        }
    }

@app.get("/api/content")
async def get_content():
    """Get all portfolio content"""
    content = load_content()
    return JSONResponse(content=content)

@app.get("/api/about")
async def get_about():
    """Get about section"""
    content = load_content()
    return JSONResponse(content=content.get('about', {}))

@app.get("/api/projects")
async def get_projects():
    """Get all projects"""
    content = load_content()
    return JSONResponse(content=content.get('projects', []))

@app.get("/api/ai-builds")
async def get_ai_builds():
    """Get AI builds/projects"""
    content = load_content()
    return JSONResponse(content=content.get('ai_builds', []))

@app.get("/api/linkedin")
async def get_linkedin_highlights():
    """Get LinkedIn highlights"""
    content = load_content()
    return JSONResponse(content=content.get('linkedin_highlights', []))

@app.get("/api/github")
async def get_github_repos():
    """Get GitHub repositories"""
    content = load_content()
    return JSONResponse(content=content.get('github_repos', []))

@app.get("/api/blog")
async def get_blog_posts():
    """Get all blog posts"""
    posts = load_blog_posts()
    return JSONResponse(content=posts)

@app.get("/api/blog/{post_id}")
async def get_blog_post(post_id: str):
    """Get a specific blog post by ID"""
    posts = load_blog_posts()
    post = next((p for p in posts if p['id'] == post_id), None)

    if not post:
        raise HTTPException(status_code=404, detail="Blog post not found")

    return JSONResponse(content=post)

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "timestamp": datetime.now().isoformat()}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
