export type Post = {
  id: number;
  title: string;
  author: string;
  content: string;
};

const posts: Post[] = [
  {
    id: 1,
    title: 'Understanding How Modern Browsers Render Web Pages',
    author: 'Jane Doe',
    content:
      'This post explains the basic rendering pipeline, showing how browsers parse HTML, apply CSS, and execute JavaScript to build responsive interfaces.',
  },
  {
    id: 2,
    title: 'Improving Frontend Performance Through Small Tweaks',
    author: 'John Smith',
    content:
      'We explore practical techniques like reducing bundle sizes, optimizing images, and minimizing layout shifts to speed up modern web apps.',
  },
  {
    id: 3,
    title: 'A Quick Guide to Structuring Reusable UI Components',
    author: 'Emily Carter',
    content:
      'This article covers approaches for designing modular components using clear props, predictable state flows, and scalable file organization.',
  },
  {
    id: 4,
    title: 'Exploring Effective Patterns for Handling API Requests',
    author: 'Michael Lee',
    content:
      'We look at strategies for managing asynchronous data, handling errors cleanly, and improving stability in frontend request flows.',
  },
  {
    id: 5,
    title: 'How CSS Layout Techniques Have Evolved Over Time',
    author: 'Sara Fields',
    content:
      'This post highlights the shift from floats to Flexbox and Grid, explaining how these tools simplify alignment and responsive design.',
  },
  {
    id: 6,
    title: 'Building Scalable Authentication in Web Applications',
    author: 'David Hill',
    content:
      'Here we discuss token storage, session management, and secure patterns that help maintain user authentication across modern apps.',
  },
  {
    id: 7,
    title: 'Creating Maintainable Code With Clear Naming Conventions',
    author: 'Linda Park',
    content:
      'We explore how using consistent naming and simple patterns enhances readability and reduces complexity in long-term frontend projects.',
  },
  {
    id: 8,
    title: 'Understanding State Management in Large Applications',
    author: 'Robert King',
    content:
      'This post explains when to lift state, when to use libraries, and how to avoid unnecessary re-renders that slow down UI performance.',
  },
  {
    id: 9,
    title: 'Optimizing Web Accessibility With Simple Adjustments',
    author: 'Olivia Hart',
    content:
      'We examine small improvements like proper semantic tags, ARIA roles, keyboard navigation, and contrast tweaks that boost usability.',
  },
  {
    id: 10,
    title: 'Developing Strong API Contracts for Frontend Stability',
    author: 'Nathan Brooks',
    content:
      'This entry discusses the importance of predictable schemas, versioning, and validation to ensure consistent communication between services.',
  },
];

export function getAllPosts() {
  return posts;
}

export function createPost(post: Omit<Post, 'id'>) {
  const lastId = posts.at(-1)?.id || 0;
  const newPost = { id: lastId + 1, ...post };
  posts.push(newPost);

  return newPost;
}
