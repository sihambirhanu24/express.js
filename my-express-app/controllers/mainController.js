exports.home = (req, res) => {
  res.json({ message: 'Welcome to Express MVC App' })
}

exports.about = (req, res) => {
  res.json({ message: 'This is the about page' })
}

exports.contact = (req, res) => {
  res.json({ email: 'contact@example.com' })
}

exports.time = (req, res) => {
  res.json({ time: new Date().toLocaleTimeString() })
}

exports.echo = (req, res) => {
  if (!req.body) {
    return res.status(400).json({ error: 'No JSON data sent' })
  }
  res.json({
    receivedData: req.body
  })
}
