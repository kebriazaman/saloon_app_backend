
import prisma from '../config/db.js'
import bcrypt from 'bcrypt'

function generateOtp() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

export const registerUser = async (req, res) => {
    try {


        const { email, password } = req.body;

        console.log(req.body);

        const existingUser = await prisma.user.findUnique( {
            where: {email}
        } );

        if (existingUser) {
            return res.status(400).json({ message: 'User with this email already exists'});
        }


        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await prisma.user.create( {
            data: {
                email,
                password: hashedPassword,
                isVerified: false,
            }
        } );

        const otpCode = generateOtp();
        const expiresAt = new Date(Date.now() + 10 * 60 * 1000 );


        await prisma.otp.create( {
            data: {
                code: otpCode,
                expiresAt,
                userId: user.id
            }
        });


        res.status(201).json({
            message: 'User registered successfully. Verify OTP to activate account.',
            otp: otpCode,
        });

    } catch (e) {
        console.log(e);
        res.status(500).json({ message: 'Server error' });
        
    }
}