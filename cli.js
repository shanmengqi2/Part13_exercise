const { sequelize } = require('./util/database');
const Blog = require('./models/Blog');

const main = async () => {
  try {
    const blogs = await Blog.findAll({ raw: true });
    blogs.forEach(blog => {
      console.log(`${blog.author}: '${blog.title}', ${blog.likes} likes`);
    });
    await sequelize.close();
  } catch (error) {
    console.error('Unable to connect to the database:', error);
    process.exit(1);
  }
};

main();
