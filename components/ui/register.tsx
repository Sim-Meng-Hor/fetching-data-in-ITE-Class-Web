"use client"

import * as React from "react"
import { Eye, EyeOff, LockKeyhole, Mail, User, ArrowRight } from "lucide-react"
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"

const formSchema = z.object({
    firstName: z.string().min(2, "First name must be at least 2 characters."),
    lastName: z.string().min(2, "Last name must be at least 2 characters."),
    username: z.string().min(3, "Username must be at least 3 characters."),
    email: z.string().email("Please enter a valid email address."),
    password: z.string().min(5, "Password must be at least 5 characters."),
    confirmPassword: z.string().min(5, "Please confirm your password."),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
})

type FormValues = z.infer<typeof formSchema>

export function RegisterForm() {
    const [showPassword, setShowPassword] = React.useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = React.useState(false)

    const {
        register,
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<FormValues>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            firstName: "",
            lastName: "",
            username: "",
            email: "",
            password: "",
            confirmPassword: "",
        },
    })

    function onSubmit(data: FormValues) {
        toast("Registration submitted", {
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
                    Create account
                </h1>
                <p className="mt-2 max-w-sm text-sm leading-6 text-neutral-500">
                    Join us today and start bringing your words, data, and teams together
                </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-2">
                        <div className="relative">
                            <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                            <input
                                type="text"
                                placeholder="First name"
                                {...register("firstName")}
                                className="h-11 w-full rounded-xl border-0 bg-neutral-100/90 pl-10 pr-4 text-sm text-neutral-900 outline-none ring-1 ring-transparent placeholder:text-neutral-400 focus:ring-2 focus:ring-sky-400"
                            />
                        </div>
                        {errors.firstName && (
                            <p className="text-xs text-red-500">{errors.firstName.message}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <div className="relative">
                            <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                            <input
                                type="text"
                                placeholder="Last name"
                                {...register("lastName")}
                                className="h-11 w-full rounded-xl border-0 bg-neutral-100/90 pl-10 pr-4 text-sm text-neutral-900 outline-none ring-1 ring-transparent placeholder:text-neutral-400 focus:ring-2 focus:ring-sky-400"
                            />
                        </div>
                        {errors.lastName && (
                            <p className="text-xs text-red-500">{errors.lastName.message}</p>
                        )}
                    </div>
                </div>

                <div className="space-y-2">
                    <div className="relative">
                        <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                        <input
                            type="text"
                            placeholder="Username"
                            {...register("username")}
                            className="h-12 w-full rounded-xl border-0 bg-neutral-100/90 pl-10 pr-4 text-sm text-neutral-900 outline-none ring-1 ring-transparent placeholder:text-neutral-400 focus:ring-2 focus:ring-sky-400"
                        />
                    </div>
                    {errors.username && (
                        <p className="text-sm text-red-500">{errors.username.message}</p>
                    )}
                </div>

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
                            autoComplete="new-password"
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

                <div className="space-y-2">
                    <div className="relative">
                        <LockKeyhole className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                        <input
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="Confirm password"
                            autoComplete="new-password"
                            {...register("confirmPassword")}
                            className="h-12 w-full rounded-xl border-0 bg-neutral-100/90 pl-10 pr-10 text-sm text-neutral-900 outline-none ring-1 ring-transparent placeholder:text-neutral-400 focus:ring-2 focus:ring-sky-400"
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword((prev) => !prev)}
                            aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                            className="absolute inset-y-0 right-0 flex items-center px-3 text-neutral-400 hover:text-neutral-700"
                        >
                            {showConfirmPassword ? (
                                <EyeOff className="h-4 w-4" />
                            ) : (
                                <Eye className="h-4 w-4" />
                            )}
                        </button>
                    </div>
                    {errors.confirmPassword && (
                        <p className="text-sm text-red-500">{errors.confirmPassword.message}</p>
                    )}
                </div>

                <Button
                    type="submit"
                    className="h-12 w-full rounded-xl bg-neutral-900 text-base font-medium text-white hover:bg-neutral-800"
                >
                    Create Account
                </Button>
            </form>

            <div className="mt-5 text-center">
                <p className="text-sm text-neutral-500">
                    Already have an account?{" "}
                    <a href="/login" className="font-medium text-neutral-900 underline-offset-4 hover:underline">
                        Sign in
                    </a>
                </p>
            </div>
        </div>
    )
}