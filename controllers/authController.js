const bcrypt = require("bcrypt");
const { getUsers, saveUsers } = require("../models/userModel");

const signup = async (req, res) => {
    const { email, password } = req.body;

    const users = getUsers();

    const existingUser = users.find((user) => user.email === email);

    if (existingUser) {
        return res.status(400).json({
            message: "Email already exists"
        });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
        id: Date.now(),
        email,
        password: hashedPassword
    };

    users.push(newUser);
    saveUsers(users);

    res.status(201).json({
        message: "Signup successful"
    });

};
const login = async (req, res) => {
    const { email, password } = req.body;

    const users = getUsers();

    const user = users.find((user) => user.email === email);

    if (!user) {
        return res.status(401).json({
            message: "Invalid email or password"
        });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
        return res.status(401).json({
            message: "Invalid email or password"
        });
    }

    res.json({
        message: "Login successful"
    });
};
module.exports = {
    signup,
    login
};