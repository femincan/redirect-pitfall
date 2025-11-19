import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { createPost, getAllPosts } from './posts';

const app = new Hono();

app.use('*', async (c, next) => {
  const path = c.req.path;

  if (path !== '/' && !path.endsWith('/') && !path.includes('.')) {
    return c.redirect(path + '/', 301);
  }

  await next();
});

app.get('/', (c) => {
  return c.text('Hello!');
});

app
  .get('/posts/', (c) => {
    const posts = getAllPosts();
    return c.json(posts);
  })
  .post('/posts/', async (c) => {
    const body = await c.req.json();

    if (!body.title || !body.author || !body.content) {
      return c.json(
        { error: 'Missing required fields: title, author, or content' },
        400
      );
    }

    const createdPost = createPost({
      title: body.title,
      author: body.author,
      content: body.content,
    });

    return c.json(createdPost, 201);
  });

serve(
  {
    fetch: app.fetch,
    port: 3000,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  }
);
