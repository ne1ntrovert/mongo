import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: { type: String, required: true, minlength: 2 },
    surname: { type: String, required: true, minlength: 2 },
    username: { type: String, required: true, minlength: 5 },
});

export default mongoose.model('user', userSchema);
