'use client'
import { useForm } from "react-hook-form";
import { Button } from "../../../components/Button";

const signup = () => {
    const {register, handleSubmit} = useForm();
    const onSubmit = (data: any) => {
        console.log(data)
    }
    return (
       <div className="bg-zinc-50 font-sans">
            <div className="flex flex-col items-center justify-center gap-8 px-4 py-16">
                <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200 p-8">
                    <div className="text-center mb-4">
                        <h2 className="text-3xl font-bold">
                            Welcome back
                        </h2>
                        <p className="text-md text-slate-500 pt-2">Sign in to your account to continue</p>
                    </div>
                           
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div className="grid gap-2 mb-2">
                            <label>Email</label>
                            <input className="border border-slate-300 rounded-lg py-3 pl-2" type="text" {...register("email")} />
                        </div>
                        <div className="grid gap-2 mb-2">
                            <label>Password</label>
                            <input className="border border-slate-300 rounded-lg py-3 pl-2" type="password" {...register("new_password")} />
                        </div>
                        <div className="mt-8">
                            <Button className="w-full" variant="gradient" size="lg">Create Account</Button>
                        </div>
                    </form>
                </div> 
            </div>
        </div>
    )
}

export default signup;