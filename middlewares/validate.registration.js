import { registerSchema } from '../validations/auth.schema.js';

export const validateRegistration = (req, res, next) => {
  const { error } = registerSchema.validate(req.body, { abortEarly: true });

  if (error) {

    return res.status(400).json({
        status: 'error',
        message: error.details[0].message
    })

  }

  next();
};
