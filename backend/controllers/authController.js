const User = require('../models/users');

const loginUser = async (req, res) => {
    try {
        const user = await User.findById(req.session.userId)
            .select('-password');

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        res.status(200).json({
            isLoggedIn: true,
            user
        });

    } catch (error) {
        res.status(500).json({
            message: 'Error fetching user',
            error: error.message
        });
    }
};

const logout = (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({
                message: 'Logout failed'
            });
        }

        res.clearCookie('connect.sid');

        res.status(200).json({
            message: 'Logout successful'
        });
    });
};

const updateUser = async (req, res) => {
    try {
        const { name, email, phone } = req.body;

        if (!name || !email || !phone) {
            return res.status(400).json({
                message: 'Please fill all profile fields'
            });
        }

        const normalizedEmail = email.trim().toLowerCase();
        const normalizedPhone = String(phone).trim();

        if (!/^\d+$/.test(normalizedPhone)) {
            return res.status(400).json({
                message: 'Please enter a valid phone number'
            });
        }

        const existingUser = await User.findOne({
            email: { $regex: `^${normalizedEmail.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, $options: 'i' },
            _id: { $ne: req.session.userId }
        });

        if (existingUser) {
            return res.status(409).json({
                message: 'Email address is already in use'
            });
        }

        const user = await User.findByIdAndUpdate(
            req.session.userId,
            {
                name: name.trim(),
                email: normalizedEmail,
                phone: Number(normalizedPhone)
            },
            { new: true, runValidators: true }
        ).select('-password');

        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            });
        }

        res.status(200).json({
            message: 'Profile updated successfully',
            user
        });
    } catch (error) {
        res.status(500).json({
            message: 'Error updating profile',
            error: error.message
        });
    }
};

module.exports = { loginUser, logout, updateUser };