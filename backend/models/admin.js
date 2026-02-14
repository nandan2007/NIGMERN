import mongoose from "mongoose";

const adminSchema = mongoose.Schema({
    username: {               // changed from username → name
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,     // optional but recommended
    },
    password: {
        type: String,
        required: true,
    },
});

const Admin = mongoose.model("Admin", adminSchema);
export default Admin;