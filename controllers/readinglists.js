const router = require("express").Router()
const { SECRET } = require('../util/config')
const jwt = require('jsonwebtoken')

const { Blog, User, UserBlogs } = require("../models/index");
const { Op } = require("sequelize");

const { tokenExtractor } = require('../util/middleware')
// tokenExtractor
// const tokenExtractor = (req, res, next) => {
//   const authorization = req.get('authorization')
//   if (authorization && authorization.toLowerCase().startsWith('bearer ')) {
//     try {
//       req.decodedToken = jwt.verify(authorization.substring(7), SECRET)
//     } catch {
//       return res.status(401).json({ error: 'token invalid' })
//     }
//   } else {
//     return res.status(401).json({ error: 'token missing' })
//   }
//   next()
// }

// adding to readinglist
router.post('/', tokenExtractor, async (req, res) => {
  const user = await User.findByPk(req.decodedToken.id)
  const blogId = req.body.blogId
  if (user && blogId) {
    const ub = await UserBlogs.create({
      ...req.body
    })
    res.json(ub)
  } else {
    res.status(404).end
  }
})

// alter isRead status
router.post('/:id', tokenExtractor, async (req, res) => {
  // todo
  const user = await User.findByPk(req.decodedToken.id)
  const readingListItem = await UserBlogs.findByPk(req.params.id)
  if (user && readingListItem.userId === user.id) {
    readingListItem.isRead = req.body.isRead
    const newRLI = await readingListItem.save()
    res.json(newRLI)
  } else {
    res.status(404).end
  }
})



module.exports = router