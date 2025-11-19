# Quick Start Guide

Get your portfolio up and running in under 5 minutes!

## Fastest Way to Start

```bash
# 1. Make deploy script executable
chmod +x deploy.sh

# 2. Run the deploy script
./deploy.sh

# 3. Choose option 1 (Local Development)
```

That's it! Your portfolio will be running at:
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs

## Customize Your Content

Edit `backend/data/content.json` to update:
- Your name and bio
- Projects and AI builds
- Skills and interests
- LinkedIn highlights
- GitHub repos

## Add Blog Posts

Create `.md` files in `backend/data/blog/`:

```markdown
---
title: My Awesome Post
date: 2024-01-15
author: Your Name
tags: tech, coding
---

Your content here...
```

## Next Steps

1. **Customize Content** - Update `backend/data/content.json` with your info
2. **Add Projects** - Add your own projects to the JSON file
3. **Write Blog Posts** - Create markdown files in `backend/data/blog/`
4. **Customize Theme** - Edit colors in `frontend/tailwind.config.js`
5. **Deploy** - Run `./deploy.sh` and choose option 2 for production build

## Need Help?

Check out the full [README.md](./README.md) for detailed documentation.

## Common Commands

```bash
# Development
./deploy.sh  # Choose option 1

# Production Build
./deploy.sh  # Choose option 2

# Using Docker
docker-compose up

# Manual Backend Start
cd backend && source venv/bin/activate && python main.py

# Manual Frontend Start
cd frontend && npm install && npm run dev
```

Enjoy building your portfolio! 🚀
