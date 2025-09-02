const User = require('../models/user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

class UserController {

    static createUsers = async (req, res) => {
        const data = req.body;

        try {
            if (data.confirmPassword !== data.password) {
                return res.status(400).json({ message: 'Password does not match' });
            }

            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(data.password, salt);

            const user = new User({
                name: data.name,
                username: data.username,
                email: data.email,
                password: hashedPassword,  
            });

            const savedUser = await user.save();
            res.status(200).json(savedUser);

        } catch (error) {
            console.error(error);
            res.status(400).json({ message: error.message });
        }
    };


    static login = async (req, res) => {
        const { username, password } = req.body;

        try {
            const user = await User.findOne({ username });
            if (!user) {
                return res.status(401).json({ message: "Invalid username or password" });
            }

            const isMatch = await bcrypt.compare(password, user.password);
            if (!isMatch) {
                return res.status(401).json({ message: "Invalid username or password" });
            }

            const token = jwt.sign(
                { id: user._id, username: user.username },
                process.env.JWT_SECRET_USER
            );

            res.status(200).json({
                message: "Login successful",
                token,
                username: user.username,
                name: user.name,
            });

        } catch (error) {
            console.error(error);
            res.status(500).json({ message: "Server error, please try again later" });
        }
    };

}

module.exports = UserController;
