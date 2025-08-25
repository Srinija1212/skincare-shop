import { body, query } from "express-validator";

export const productCreateRules = [
  body("name").trim().notEmpty().withMessage("Name is required"),
  body("price").isFloat({ min: 0 }).withMessage("Price must be >= 0"),
  body("countInStock")
    .optional()
    .isInt({ min: 0 })
    .withMessage("countInStock must be >= 0"),
  body("images").optional().isArray(),
  body("ingredients").optional().isArray(),
  body("skinTypes").optional().isArray(),
];

export const productListRules = [
  query("page").optional().isInt({ min: 1 }),
  query("limit").optional().isInt({ min: 1, max: 100 }),
  query("search").optional().isString(),
];
