"use client"

import * as React from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Mail } from "lucide-react"

const schema = z.object({
    email: z.string().email("Please enter a valid email address."),
})

type FormValues = z.infer<typeof schema>

export function ForgotPasswordForm() {
    const [isSubmitting, setIsSubmitting] = React.useState(false)
    const [sent, setSent] = React.useState(false)
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<FormValues>({
        resolver: zodResolver(schema),
        defaultValues: { email: "" },
    })

    async function onSubmit(values: FormValues) {
        setIsSubmitting(true)
        try {
            // OPTIONAL: call your backend endpoint to send a reset email
            // await fetch("/api/auth/forgot-password", {
            //   method: "POST",
            //   headers: { "Content-Type": "application/json" },
            //   body: JSON.stringify({ email: values.email }),
            // })

            // For now we just show the success state
            setSent(true)
        } catch (err) {
            // handle error (you can show an error toast or message)
            console.error(err)
            // optionally set an error state to show to the user
        } finally {
            setIsSubmitting(false)
        }
    }

    if (sent) {
        return (
            <div className="w-full max-w-[420px] rounded-[28px] border border-white/50 bg-white/70 px-6 py-8 shadow-[0_20px_70px_rgba(96,165,250,0.25)] backdrop-blur-xl">
                <div className="text-center">
                    <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-md ring-1 ring-black/5">
                        <Mail className="h-6 w-6 text-neutral-700" />
                    </div>
                    <h2 className="text-xl font-semibold text-neutral-900">Check your email</h2>
                    <p className="mt-2 text-sm text-neutral-500">
                        If an account exists for that email, we&apos;ve sent instructions to reset your password.
                    </p>

                    <div className="mt-6">
                        <a
                            href="/login"
                            className="inline-block rounded-xl bg-neutral-900 px-6 py-2 text-sm font-medium text-white hover:bg-neutral-800"
                        >
                            Back to sign in
                        </a>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="w-full max-w-[420px] rounded-[28px] border border-white/50 bg-white/70 px-6 py-8 shadow-[0_20px_70px_rgba(96,165,250,0.25)] backdrop-blur-xl">
            <div className="flex flex-col items-center text-center">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-md ring-1 ring-black/5">
                    <Mail className="h-6 w-6 text-neutral-700" />
                </div>

                <h1 className="text-[22px] font-semibold tracking-tight text-neutral-900">
                    Reset your password
                </h1>
                <p className="mt-2 max-w-sm text-sm leading-6 text-neutral-500">
                    Enter the email associated with your account and we&apos;ll send reset instructions.
                </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
                <div>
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
                        <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
                    )}
                </div>

                <div className="flex justify-end">
                    <a href="/login" className="text-sm text-neutral-700 underline-offset-4 hover:underline">
                        Back to sign in
                    </a>
                </div>

                <button
                    type="submit"
                    className="mt-2 h-12 w-full rounded-xl bg-neutral-900 text-base font-medium text-white hover:bg-neutral-800 disabled:opacity-60"
                    disabled={isSubmitting}
                >
                    {isSubmitting ? "Sending..." : "Send reset link"}
                </button>
            </form>
        </div>
    )
}