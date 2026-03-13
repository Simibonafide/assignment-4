const logger = (req, res, next) => {
  const users = readUsers();
  const { name, age, gender } = req.body;
  const date = new Date();
  const newUser = {
    id: Date.now(),
    name: name,
    age: age,
    gender: gender,
    dateAdded: date.toISOString(),
  };

  users.push(newUser);
  writeUsers(users);

  res.status(201).json({
    success: true,
    date: newUser,
  });

  next();
};

module.exports = logger;
