const validateProduct = (req, res, next) => {
  const { name, price, category, description, stock } = req.body;
  if (!name || !price || !category || !stock) {
    return "name, price, category and stock are required";
  }

  if (typeof name !== "string" || name.length <= 2) {
    return `Name must have a minimum of 2 characters, your current length is ${name.length}`;
  }

  if (typeof price !== "number" || price <= 0) {
    return "Price must be a number and must be greater than 0";
  }

  const allowedCategory = ["Electronics", "Clothes", "Food"];
  if (!allowedCategory.includes(category)) {
    return "category must be one of electronics, clothes or food";
  }

  if (typeof description !== "string" || description.length > 200) {
    return `description should be have a maximum of 200 characters, your current length is ${description.length}`;
  }

  if (typeof stock !== "number" || stock < 0) {
    return "stock must be a number and cannot be less than 0";
  }

  next();
};

module.exports = validateProduct;
