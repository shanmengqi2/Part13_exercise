const router = require('express').Router()

const Session = require('../models/Session')
// const { tokenExtractor } = require('../util/middleware')
router.delete('/', async (req, res) => {
  // todo
  const tokenNow = req.get('authorization')
  if (tokenNow) {
    const token = tokenNow.substring(7)
    const session = await Session.findOne({ where: { token } })
    session.valid = false
    await session.save()
    res.json({ message: "user loggout" })
  } else {
    res.json({ error: 'no login' })
  }
})

module.exports = router