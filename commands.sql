CREATE TABLE blogs (
  id SERIAL PRIMARY KEY,
  author TEXT,
  url TEXT NOT NULL,
  title TEXT NOT NULL,
  likes INTEGER DEFAULT 0
 );

 INSERT INTO blogs (author, url, title, likes) VALUES 
 ('John Doe', 'https://example.com/first-post', 'Getting Started with PostgreSQL', 15),
 ('Jane Smith', 'https://devblog.io/async-patterns', 'Understanding Async Patterns', 42),
 ('Alex Johnson', 'https://techblog.net/docker-tips', 'Docker Best Practices for 2024', 28);

 