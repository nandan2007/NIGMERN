import Admin from "../models/admin.js";

// REGISTER ADMIN
export const createAdmin = async (req, res) => {
    try {
        const { email, username, password, confirmPassword } = req.body;

        if (!email || !username || !password || !confirmPassword) {
            throw new Error("All fields are required");
        }

        const existingAdmin = await Admin.findOne({ email });
        if (existingAdmin) {
            throw new Error("Admin already exists");
        }

        if (password !== confirmPassword) {
            throw new Error("Passwords do not match");
        }

        // create admin (WITHOUT confirmPassword)
        const admin = await Admin.create({
            email,
            username,
            password
        });

        res.status(201).json({ admin });

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};


// LOGIN ADMIN
export const loginAdmin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            throw new Error("All fields are required");
        }

        const admin = await Admin.findOne({ email });
        if (!admin) {
            throw new Error("Admin not found");
        }

        if (admin.password !== password) {
            throw new Error("Incorrect password");
        }

        res.status(200).json({ admin });

    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};