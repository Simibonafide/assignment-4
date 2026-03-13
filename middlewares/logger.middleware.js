const logger = (req, res, next) => {
  const date = new Date();
  const newUser = {
    dateAdded: date.toISOString(),
  };

  res.status(201).json({
    success: true,
    date: newUser,
  });

  next();
};

module.exports = logger;
