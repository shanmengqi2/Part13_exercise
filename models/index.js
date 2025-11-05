const Blog = require('./Blog')
const User = require('./User')
const UserBlogs = require('./User_blog')
const Session = require('./Session')

User.hasMany(Blog)
Blog.belongsTo(User)

User.belongsToMany(Blog, { through: UserBlogs, as: 'readinglist_blogs' })
Blog.belongsToMany(User, { through: UserBlogs, as: 'user_added_readinglist' })

User.hasMany(Session)
Session.belongsTo(User)

module.exports = {
  Blog,
  User,
  UserBlogs,
  Session
}