const router = require("express").Router()
const { SECRET } = require('../util/config')
const jwt = require('jsonwebtoken')

const { Blog, User } = require("../models/index");
const { Op } = require("sequelize");
const { tokenValid } = require('../util/middleware')

router.get('/', async (request, response) => {
  let where_info = {}
  if (request.query.search) {
    const searchCondition = [
      { title: { [Op.iLike]: `%${request.query.search}%` } },
      { author: { [Op.iLike]: `%${request.query.search}%` } }
    ]
    where_info = {
      [Op.or]: searchCondition
    }
  }
  const blogs = await Blog.findAll({
    attributes: { exclude: ['userId'] },
    include: {
      model: User,
      attributes: ['username']
    },
    where: where_info,
    order: [['likes', 'DESC']]
  });
  response.json(blogs);
});

// tokenExtractor
const tokenExtractor = (req, res, next) => {
  const authorization = req.get('authorization')
  if (authorization && authorization.toLowerCase().startsWith('bearer ')) {
    try {
      req.decodedToken = jwt.verify(authorization.substring(7), SECRET)
    } catch {
      return res.status(401).json({ error: 'token invalid' })
    }
  } else {
    return res.status(401).json({ error: 'token missing' })
  }
  next()
}


router.post('/', tokenValid, tokenExtractor, async (req, res) => {
  const user = await User.findByPk(req.decodedToken.id)
  // const blog = request.body;
  const newBlog = await Blog.create({ ...req.body, userId: user.id });
  res.status(201).json(newBlog);
});

const blogFinder = async (request, _, next) => {
  request.blog = await Blog.findByPk(request.params.id);
  next();
}

router.delete('/:id', blogFinder, tokenExtractor, async (request, response) => {
  const user = await User.findByPk(request.decodedToken.id)

  if (request.blog && user) {
    await request.blog.destroy();
    response.status(200).json({ "result": `blog with id ${request.params.id} is deleted successfully` });
  }

});

router.put('/:id', blogFinder, async (request, response) => {
  if (!request.blog) {
    return response.status(404).json({ "result": "blog not found" });
  }
  request.blog.likes = request.body.likes;
  await request.blog.save();
  response.status(200).json({ "likes": request.blog.likes });
})

module.exports = router