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

module.exports = { loginUser, logout };