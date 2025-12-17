
'use client'
import { useTransition } from 'react';
import { useForm } from "react-hook-form";
import { Button } from "../../../components/Button"
import { Check } from "lucide-react"
import { signupAction } from "./action";
import { redirect } from "next/navigation";
import { SimpleNavbar } from '../../../components/SimpleNavbar';

const signup = () => {
    const { register,
        handleSubmit,
        setError,
        formState: { errors }
    } = useForm();

    const [isPending, startTransition] = useTransition();

    const onSubmit = async (data: any) => {
        console.log(data)
        const { new_password, confirm_password } = data;
        if (new_password !== confirm_password) {
            setError("confirm_password", {
                type: "manual",
                message: "Passwords do not match",
            });
            return;
        }
        startTransition(async () => {
            const result: any = await signupAction(data);
            console.log("Signup result:", result);
            if (result.success) {
                redirect("/dashboard");
            } else {
                setError("email", {
                    type: "manual",
                    message: result.error || "Signup failed",
                });
            }
        });
    }
    return (
        <>
            <SimpleNavbar />
            <div className="bg-zinc-50 font-sans">
                <div className="flex flex-col items-center justify-center gap-8 px-4 py-16">
                    <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200 p-8">
                        <div className="text-center mb-4">
                            <h2 className="text-3xl font-bold">
                                Create your account
                            </h2>
                            <p className="text-md text-slate-500 pt-2">Start making smarter financial decisions today</p>
                        </div>

                        <form onSubmit={handleSubmit(onSubmit)}>
                            <div className="grid gap-2 mb-2">
                                <label>Full Name</label>
                                <input className="border border-slate-300 rounded-lg py-3 pl-2" type="text" {...register("fullname")} />
                            </div>
                            <div className="grid gap-2 mb-2">
                                <label>Email</label>
                                <input className="border border-slate-300 rounded-lg py-3 pl-2" type="text" {...register("email")} />
                                {errors.email?.message && (
                                    <p className="text-red-500 text-sm mt-1">{String(errors.email.message)}</p>
                                )}
                            </div>
                            <div className="grid gap-2 mb-2">
                                <label>Password</label>
                                <input className="border border-slate-300 rounded-lg py-3 pl-2" type="password" {...register("new_password")} />
                            </div>
                            <div className="grid gap-2 mb-2">
                                <label>Confirm Password</label>
                                <input className="border border-slate-300 rounded-lg py-3 pl-2" type="password" {...register("confirm_password")} />
                                {errors.confirm_password?.message && (
                                    <p className="text-red-500 text-sm mt-1">{String(errors.confirm_password.message)}</p>
                                )}
                            </div>
                            <div className="mt-8">
                                <Button className="w-full ${isPending" disabled={isPending} variant="gradient" size="lg">Create Account</Button>
                            </div>
                        </form>
                    </div>
                    <div className="flex justify-between items-center w-full max-w-md text-slate-500">
                        <div className="flex flex-col items-center justify-center gap-2">
                            <div className="flex w-10 h-10 rounded-full bg-green-200 justify-center items-center text-green-600 text-xl font-bold"><Check /></div>
                            <div className="text-xs">Free 14-day trial</div>
                        </div>
                        <div className="flex flex-col items-center justify-center gap-2">
                            <div className="flex w-10 h-10 rounded-full bg-blue-200 justify-center items-center text-blue-600 text-xl font-bold"><Check /></div>
                            <div className="text-xs">No credit card</div>
                        </div>
                        <div className="flex flex-col items-center justify-center gap-2">
                            <div className="flex w-10 h-10 rounded-full bg-purple-200 justify-center items-center text-purple-600 text-xl font-bold"><Check /></div>
                            <div className="text-xs">Cancel any time</div>
                        </div>
                    </div>
                </div>
            </div>
        </>

    )
}

export default signup;