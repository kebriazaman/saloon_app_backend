import {body, validationResult} from 'express-validator'

export default registrationValidator = [
    body('email')
        .notEmpty().withMessage('Email is required')
        .isEmail().withMessage('Email must be valid'),
    body('password')
        .notEmpty().withMessage('Password is required')
        .isLength( {min: 6} ).withMessage('Password must be at least 6 characters long'),
    
    (req, res, next) => {
        const erros = validationResult(req);
        if (!erros.isEmpty) {
            return res.status(400).json({erros: erros.array()});
        }
        next();  
    }
];