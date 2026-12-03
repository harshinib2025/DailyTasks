import jwt from "jsonwebtoken";
import { configDotenv } from "dotenv";

configDotenv();

const user={
    id:"12345",
    name:"harsh",
    email:"harsh@gmail.com"
}

async function jwtDemo() {
    const token=jwt.sign({
        id:user.id,
        email:user.email
    },process.env.JWT_SECRET,{
        expiresIn:"1h"
    })
    console.log("Generated JWT token:");
    console.log(token);
    const decoded=jwt.verify(
        token,process.env.JWT_SECRET
    );
    console.log("verified token data")
    console.log(decoded);

    console.log("user id:", decoded.id);
    console.log("user email:", decoded.email);

    try{
        const invalidToken=token="123";
        jwt.verify(
            invalidToken,process.env.JWT_SECRET
        );
    } 
    catch (error) {
        console.log("Invalid token");
    }

}
jwtDemo();  

