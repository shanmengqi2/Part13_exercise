const router = require("express").Router()
const { User, Blog, UserBlogs } = require('../models/index')
const bcrypt = require('bcrypt')
const { Op } = require('sequelize')

// adding a new user
router.post('/', async (req, res) => {
  const user = User.build({
    ...req.body,
    passwordHash: await bcrypt.hash(req.body.password, 10)
  })
  const newUser = await user.save()
  res.json(newUser)
})

// GET api/users (listing all users)
router.get('/', async (_, res) => {
  const users = await User.findAll({
    include: {
      model: Blog,
      attributes: { exclude: ['userId', 'passwordHash'] }
    }
  })
  res.json(users)
})

//GET SINGLE USER WITH READINGLISTS
router.get('/:id', async (req, res) => {
  let where_info = {}
  const readStatus = req.query.read
  if (readStatus) {
    where_info = {
      isRead: { [Op.eq]: readStatus }
    }
  }
  const userId = req.params.id
  if (userId) {
    const user = await User.findByPk(userId, {
      attributes: { exclude: ['userId'] },
      include: [
        {
          model: Blog,
          as: 'readinglist_blogs',
          attributes: { exclude: ['blogId', 'userId'] },
          through: {
            attributes: ['id', 'isRead'],
            where: where_info
          },
        },
      ],
    })
    res.json(user)
  } else {
    res.status(404).end()
  }
})

// PUT api/users/:username (changing a username, keep in mind that the parameter is not id but username)
router.put('/:username', async (req, res) => {
  const user = await User.findOne({ where: { username: req.params.username } })
  if (!user) {
    return res.status(404).json({ error: 'user not found' })
  }
  if (req.body.username) {
    user.username = req.body.username
  }
  if (req.body.disabled) {
    user.disabled = req.body.disabled
  }

  await user.save()
  res.json(user)
})



module.exports = router