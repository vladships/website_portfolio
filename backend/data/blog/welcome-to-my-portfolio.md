---
title: Welcome to My Portfolio
date: 2024-01-15
author: Vlad
tags: introduction, portfolio, web development
excerpt: Discover how I built this modern portfolio using React, FastAPI, and cutting-edge web technologies.
---

# Welcome to My Portfolio

I'm excited to share my new portfolio website with you! This project represents not just a showcase of my work, but also a demonstration of modern web development practices.

## Tech Stack

This portfolio is built with:

- **Frontend**: React with Vite for lightning-fast development
- **Backend**: FastAPI for a robust and fast API
- **Styling**: Tailwind CSS for modern, responsive design
- **Deployment**: Optimized for both Vercel and local hosting

## Features

### Auto-Generated Content

One of the coolest features is the auto-generated content system. All projects, AI builds, and professional highlights are loaded from a simple JSON schema. This makes it incredibly easy to update and maintain.

### Dark Mode

The portfolio includes a beautiful dark mode that respects your system preferences and remembers your choice.

### Blog Engine

Yes, you're reading a blog post right now! The blog engine supports markdown files, making it easy to write and publish new content.

```python
# Example: Loading blog posts in FastAPI
def load_blog_posts():
    posts = []
    for md_file in BLOG_DIR.glob("*.md"):
        # Parse markdown and frontmatter
        content = parse_markdown(md_file)
        posts.append(content)
    return posts
```

## What's Next?

I'm constantly working on new projects and learning new technologies. Stay tuned for more blog posts about:

- Building AI-powered applications
- Web development best practices
- Cloud architecture patterns
- And much more!

Thanks for visiting, and feel free to reach out if you'd like to collaborate on something awesome!
