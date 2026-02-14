import Customer from "../models/customer.js";

// create customer with name, email and password
// if customer already exists return error
// if customer created return success
export const createCustomer = async (req, res) => {
    try {
        const { name, email, password, confirmPassword } = req.body;

        if (!name || !email || !password || !confirmPassword) {
            throw new Error("All fields are required");
        }

        const existingCustomer = await Customer.findOne({ email });
        if (existingCustomer) {
            throw new Error("Customer already exists");
        }

        if (password !== confirmPassword) {
            throw new Error("Passwords do not match");
        }

        const customer = await Customer.create(req.body);
        res.status(201).json({ customer });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};


// login customer with email and password
// if customer not found return error
// if customer found return success

export const loginCustomer = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            throw new Error("All fields are required");
        }

        const customer = await Customer.findOne({ email });
        if (!customer) {
            throw new Error("Customer not found");
        }

        if (customer.password !== password) {
            throw new Error("Incorrect password");
        }

        res.status(200).json({ customer });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};
