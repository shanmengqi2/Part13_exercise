const jwt = require('jsonwebtoken')
const router = require('express').Router()
const bcrypt = require('bcrypt')

const { SECRET } = require('../util/config')
const User = require('../models/User')
const Session = require('../models/Session')

router.post('/', async (req, res) => {
  const body = req.body

  const user = await User.findOne({
    where: {
      username: body.username
    }
  })
  const passwordCorrect = user === null ? false : await bcrypt.compare(req.body.password, user.passwordHash)

  if (!(user && passwordCorrect)) {
    return res.status(401).json({
      error: 'invalid username or password'
    })
  } else if (user.disabled) {
    return res.status(401).json({
      error: 'user is disabled'
    })
  }

  const userForToken = {
    username: user.username,
    id: user.id
  }

  const token = jwt.sign(userForToken, SECRET)
  // save token to sessions
  await Session.create({
    token,
    valid: true,
    userId: user.id
  })
  res.status(200).send({ token, username: user.username, name: user.name })
})

module.exports = router