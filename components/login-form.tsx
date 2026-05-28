"use client"

import * as React from "react"
import { Eye, EyeOff, LockKeyhole, Mail, ArrowRight } from "lucide-react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { toast } from "sonner"
import { FaFacebook } from "react-icons/fa";
import { Button } from "@/components/ui/button"
import { FaGithub } from "react-icons/fa6";
import {FcGoogle} from "react-icons/fc";
import Link from "next/link";

const formSchema = z.object({
    email: z.string().email("Please enter a valid email address."),
    password: z.string().min(5, "Password must be at least 5 characters."),
})

type FormValues = z.infer<typeof formSchema>

export function LoginForm() {
    const [showPassword, setShowPassword] = React.useState(false)

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    })

    function onSubmit(data: FormValues) {
        toast("Login submitted", {
            description: (
                <pre className="mt-2 w-[320px] overflow-x-auto rounded-md bg-black/80 p-4 text-white">
          <code>{JSON.stringify(data, null, 2)}</code>
        </pre>
            ),
            position: "bottom-right",
        })
    }

    return (
        <div className="w-full max-w-[420px] rounded-[28px] border border-white/50 bg-white/70 px-6 py-8 shadow-[0_20px_70px_rgba(96,165,250,0.25)] backdrop-blur-xl">
            <div className="flex flex-col items-center text-center">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-md ring-1 ring-black/5">
                    <ArrowRight className="h-6 w-6 text-neutral-700" />
                </div>

                <h1 className="text-[28px] font-semibold tracking-tight text-neutral-900">
                    Sign in with email
                </h1>
                <p className="mt-2 max-w-sm text-sm leading-6 text-neutral-500">
                    Make a new doc to bring your words, data, and teams together. For free
                </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
                <div className="space-y-2">
                    <div className="relative">
                        <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                        <input
                            type="email"
                            placeholder="Email"
                            autoComplete="email"
                            {...register("email")}
                            className="h-12 w-full rounded-xl border-0 bg-neutral-100/90 pl-10 pr-4 text-sm text-neutral-900 outline-none ring-1 ring-transparent placeholder:text-neutral-400 focus:ring-2 focus:ring-sky-400"
                        />
                    </div>
                    {errors.email && (
                        <p className="text-sm text-red-500">{errors.email.message}</p>
                    )}
                </div>

                <div className="space-y-2">
                    <div className="relative">
                        <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Password"
                            autoComplete="current-password"
                            {...register("password")}
                            className="h-12 w-full rounded-xl border-0 bg-neutral-100/90 pl-10 pr-10 text-sm text-neutral-900 outline-none ring-1 ring-transparent placeholder:text-neutral-400 focus:ring-2 focus:ring-sky-400"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            aria-label={showPassword ? "Hide password" : "Show password"}
                            className="absolute inset-y-0 right-0 flex items-center px-3 text-neutral-400 hover:text-neutral-700"
                        >
                            {showPassword ? (
                                <EyeOff className="h-4 w-4" />
                            ) : (
                                <Eye className="h-4 w-4" />
                            )}
                        </button>
                    </div>
                    {errors.password && (
                        <p className="text-sm text-red-500">{errors.password.message}</p>
                    )}
                </div>


                <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 text-sm text-neutral-500 justify-self-start">
                        <input
                            type="checkbox"
                            className="h-4 w-4 rounded border-neutral-800 text-neutral-900 focus:ring-neutral-900"
                        />
                        Remember me
                    </label>
                    <Link
                        href="/forgotpassword"
                        className="text-sm text-neutral-700 underline-offset-4 hover:underline justify-self-end"
                    >
                        Forgot password?
                    </Link>
                </div>

                <Button
                    type="submit"
                    className="h-12 w-full rounded-xl bg-neutral-900 text-base font-medium text-white hover:bg-neutral-800"
                >
                    Get Started
                </Button>
            </form>

            <div className="mt-5">
                <div className="flex items-center gap-3">
                    <span className="h-px flex-1 bg-neutral-200" />
                    <span className="text-xs text-neutral-400">Or sign in with</span>
                    <span className="h-px flex-1 bg-neutral-200" />
                </div>

                <div className="mt-4 grid grid-cols-3 gap-3">
                    <button
                        type="button"
                        className="flex h-11 items-center justify-center rounded-xl border border-neutral-200 bg-white shadow-sm hover:bg-neutral-50"
                    >
                        <span className="text-lg font-semibold "><FcGoogle /></span>
                    </button>
                    <button
                        type="button"
                        className="flex h-11 items-center justify-center rounded-xl border border-neutral-200 bg-white shadow-sm hover:bg-neutral-50"
                    >
                        <span className="text-lg font-semibold text-blue-500"><FaFacebook /></span>
                    </button>
                    <button
                        type="button"
                        className="flex h-11 items-center justify-center rounded-xl border border-neutral-200 bg-white shadow-sm hover:bg-neutral-50"
                    >
                        <span className="text-lg font-semibold text-black"><FaGithub /></span>
                    </button>
                </div>
                <p className="text-sm text-neutral-600 pt-5">
                    Don&apos;t have an account?{" "}
                    <Link href="/sign" className="font-medium text-neutral-900 underline-offset-4 hover:underline">
                        Create account
                    </Link>
                </p>
            </div>
        </div>
    )
}