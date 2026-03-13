const validateUser = (req, res, next) => {
  const { name, age, gender, email, } = req.body;

  

  if (!name || !age || !email) {
    return res.status(400).json({
      success: false,
      message: "name, age and email are required"
    });
  }

  if (typeof name !== "string" || name.length <= 2) {
    return res.status(400).json({
      success: false,
      message:
        "Name must have a minimum of 2 characters, your current length is " +
        name.length
    });
  }
  if (typeof age !== "number" || age < 1) {
    return res.status(400).json({
      success: false,
      message: "age must be a positive number"
    });
  }
  
  const allowedGender = ["M", "F", "O"];
  if (!allowedGender.includes(gender.toUpperCase()) || gender.length !== 1) {
    return res.status(400).json({
      success: false,
      message: "gender must be M, F or O"
    });
  }

  if (typeof email !== "string") {
    return res.status(400).json({
      success: false,
      message: "email must contain a domain"
    });
  }
  next();
};

module.exports = validateUser;