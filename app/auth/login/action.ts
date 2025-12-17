'use server'

import { prisma } from "../../../lib/prisma";
import { compare, hash } from "bcryptjs";

export const loginAction = async (email: string, password: string) => {
    console.log("Login attempt for email:", email);

    const user = await prisma.user.findUnique({
        where: { email },
    });

    if (!user) {
        console.log("User not found for email:", email);
        return { success: false, error: "Invalid email or password" };
    }
  
    const isPasswordValid = await compare(password, user.passwordHash);

    if (!isPasswordValid) {
        console.log("Invalid password for email:", email);
        return { success: false, error: "Invalid email or password" };
    }

    console.log("Login successful for email:", email);
    return { success: true, user };
}
