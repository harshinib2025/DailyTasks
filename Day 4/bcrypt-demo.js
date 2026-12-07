import bcrypt from 'bcrypt';
const password = 'myPassword123';

async function passwordDemo() {
    const hashPassword = await bcrypt.hash(password, 10);
    console.log('password:', password);
    console.log('Hashed password:', hashPassword);
    const isMatch = await bcrypt.compare(password, hashPassword);
    console.log('Password match:', isMatch);
    const isMatchWrong = await bcrypt.compare("llsubbdsjf", hashPassword);
    console.log('Wrong password match:', isMatchWrong);
} 
passwordDemo();  
