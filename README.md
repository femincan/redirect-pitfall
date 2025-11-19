# redirect-pitfall

A simple demo project showcasing a common pitfall with HTTP redirects in REST APIs. This project demonstrates how trailing slash redirects can interfere with POST requests, causing request bodies to be lost.

## What's Inside

- A basic REST API built with [Hono](https://hono.dev/) and [@hono/node-server](https://github.com/honojs/node-server)
- A `/posts/` endpoint supporting GET and POST operations
- Middleware that automatically redirects URLs without trailing slashes
- Sample post data for testing

## Project Structure

```text
src/
├── index.ts    # Main server file with Hono app and redirect middleware
└── posts.ts    # Post management logic and sample data
```

### Key Components

**`src/index.ts`**

- Sets up the Hono server
- Configures the trailing slash redirect middleware
- Defines the `/posts/` route handlers

**`src/posts.ts`**

- `getAllPosts()` - Returns all posts from the in-memory store
- `createPost(post)` - Adds a new post to the store
- Contains sample post data for testing

## Setup

```bash
# Install dependencies
pnpm install

# Run in development mode
pnpm dev
```

## License

[MIT](./LICENSE)
