const userService = require("../services/userService");

const getUser = (req, res) => {
  const users = userService.getAll;
  res.json({
    success: true,
    data: users,
  });
};

const createUser = (req, res) => {
  const user = userService.createUser(req.body);
  res.status(201).json({
    success: true,
    data: user,
  });
};

const updateUser = (req, res) => {
  const updated = userService.updateUser(req.params.id, req.body);
  if (!updated) {
    return res.status(404).json({
      success: true,
      data: updated,
    });
  }
};

const deleteUser = (req, res) => {
  const deleted = userService.deleteUser(req.params.id);
  if (!deleted) {
    return res.status(404).json({
      success: false,
    });
  }
  res.status(204).json();
};

module.exports = {
  getUser,
  createUser,
  updateUser,
  deleteUser,
};