import { body } from "express-validator";

export const createOrderRules = [
  body("orderItems")
    .isArray({ min: 1 })
    .withMessage("At least one order item is required"),
  body("itemsPrice").isFloat({ min: 0 }),
  body("shippingPrice").optional().isFloat({ min: 0 }),
  body("taxPrice").optional().isFloat({ min: 0 }),
  body("totalPrice").isFloat({ min: 0 }),
  body("shippingAddress.fullName").notEmpty(),
  body("shippingAddress.address").notEmpty(),
  body("shippingAddress.city").notEmpty(),
  body("shippingAddress.postalCode").notEmpty(),
  body("shippingAddress.country").notEmpty(),
];
