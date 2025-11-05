const errorHandler = (error, _request, response, next) => {
  console.error(error.message)

  // Sequelize验证错误
  if (error.name === 'SequelizeValidationError') {
    return response.status(400).json({
      error: error.errors.map(err => err.message)
    })
  }

  // Sequelize唯一性约束错误
  if (error.name === 'SequelizeUniqueConstraintError') {
    return response.status(400).json({
      error: error.errors.map(err => err.message)
    })
  }

  // Sequelize数据库错误
  if (error.name === 'SequelizeDatabaseError') {
    return response.status(400).json({
      error: error.message
    })
  }

  // 自定义错误（如未找到资源）
  if (error.name === 'NotFoundError') {
    return response.status(404).json({
      error: error.message
    })
  }

  // 默认错误
  next(error)
}

const unknownEndpoint = (_request, response) => {
  response.status(404).send({ error: 'unknown endpoint' })
}

const { SECRET } = require('./config.js')
const jwt = require('jsonwebtoken')
const Session = require('../models/Session.js')

const tokenValid = (req, res, next) => {
  const authorization = req.get('authorization')
  if (authorization && authorization.toLowerCase().startsWith('bearer ')) {
    const token = authorization.substring(7)
    const result = Session.findOne({ where: { token } })
    if (result && result.valid) {
      next()
    } else {
      return res.status(401).json({ error: 'token invalid, maybe expired' })
    }
  }
  next()
}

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



module.exports = {
  errorHandler,
  unknownEndpoint,
  tokenExtractor,
  tokenValid
}
