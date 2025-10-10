import { body, validationResult } from 'express-validator';


// Validation rules for creating/updating a subscription
export const validateSubscription = [
  body('name').notEmpty().withMessage('Name is required'),
  body('price').isFloat({ gt: 0 }).withMessage('Price must be a number greater than 0'),
  body('currency').isIn(['USD', 'EUR', 'GBP', 'GHC']).withMessage('Currency must be one of: USD, EUR, GBP, GHC'),
  body('frequency').isIn(['daily', 'weekly', 'monthly', 'yearly']).withMessage('Frequency must be one of: daily, weekly, monthly, yearly'),
  body('category').notEmpty().withMessage('Category is required'),
  body('paymentMethod').notEmpty().withMessage('Payment method is required'), 
  body('status').isIn(['active', 'cancelled', 'expired']).withMessage('Status must be one of: active, cancelled, expired'),
  body('startDate').isISO8601().toDate().withMessage('Start date must be a valid date').custom((value) => {
    if (value > new Date()) {
      throw new Error('Start date must be in the past');
    }   return true;}),
  body('renewalDate').optional().isISO8601().toDate().withMessage('Renewal date must be a valid date').custom((value, { req }) => {
    if (value <= req.body.startDate) {
      throw new Error('Renewal date must be after the start date');
    }   return true;}),
  body('user').isMongoId().withMessage('User ID must be a valid Mongo ID'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

// Validation rules for user registration
export const validateUser = [
  body('name').isLength({ min: 3 }).withMessage('Name must be at least 3 characters long'),
  body('email').isEmail().withMessage('Email must be valid'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long').matches(/(?=.*[0-9])(?=.*[a-zA-Z])/).withMessage('Password must contain at least one letter and one number'),
  (req, res, next) => {
    const errors = validationResult(req);   
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];

// Validation rules for user login
export const validateLogin = [
  body('email').isEmail().withMessage('Email must be valid'),
    body('password').notEmpty().withMessage('Password is required'),
    (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  }
];


