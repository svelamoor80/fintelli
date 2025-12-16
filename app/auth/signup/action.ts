'use server'

import { prisma } from "../../../lib/prisma";
import { hash } from "bcryptjs";

interface SignupData {
  email: string;
  fullname: string;
  new_password: string;
  confirm_password: string;
}

export async function signupAction(data: SignupData) {
    console.log("Signup data received:", data);
    const { email, fullname, new_password} = data;

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
    where: { email },
    });

    if (existingUser) {
        return { success: false, error: "Signup failed" };
    }

    // Hash the password
    const hashedPassword = await hash(new_password, 10);

    // Create new user
    try {
        const user = await prisma.user.create({
            data: {
                email,
                name: fullname,
                passwordHash: hashedPassword,
            },
        });
        return { success: true, user };
    } catch (error) {
        console.error("Error creating user:", error);
        return { success: false, error: "Failed to create user" };
    }
    

}



