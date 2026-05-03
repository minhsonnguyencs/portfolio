"use client";
import React, { useEffect } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { sendEmail } from "@/actions/emails/sendEmail";
import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Mail, Clock, MapPin, Loader2 } from "lucide-react";

const contactInfo = [
    {
        icon: <Mail className="w-5 h-5" />,
        label: "Email",
        value: "sonminhnguyen@gmail.com",
        color: "bg-blue-50 dark:bg-blue-950/60 text-[var(--brand-blue)]",
    },
    {
        icon: <Clock className="w-5 h-5" />,
        label: "Response Time",
        value: "Within 24 hours",
        color: "bg-green-50 dark:bg-green-950/40 text-green-600 dark:text-green-400",
    },
    {
        icon: <MapPin className="w-5 h-5" />,
        label: "Location",
        value: "Trier, Germany",
        color: "bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400",
    },
];

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <button
            className="group/btn relative flex items-center justify-center gap-2 h-11 w-full rounded-lg bg-gradient-to-br from-[var(--brand-blue)] to-blue-700 font-semibold text-white text-sm shadow-md hover:shadow-blue-500/25 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed disabled:translate-y-0"
            type="submit"
            disabled={pending}
        >
            {pending ? (
                <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Sending...
                </>
            ) : (
                <>
                    Send Message
                    <BottomGradient />
                </>
            )}
        </button>
    );
}

export default function GetInTouchForm() {
    const formRef = React.useRef<HTMLFormElement>(null);
    const [sendEmailState, sendEmailAction] = useFormState(sendEmail, {
        error: null,
        success: false,
    });
    const [open, setOpen] = React.useState(false);
    const [message, setMessage] = React.useState("");

    const handleCloseDialog = () => {
        setOpen(false);
        setMessage("");
    };

    useEffect(() => {
        if (sendEmailState.success) {
            setOpen(true);
            setMessage("Message sent successfully!");
            formRef.current?.reset();
        }
        if (sendEmailState.error) {
            setOpen(true);
            setMessage("Failed to send email. Please try again.");
        }
    }, [sendEmailState]);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl mx-auto">

            {/* Left: contact info */}
            <div className="flex flex-col justify-center gap-6">
                <div>
                    <h3 className="text-xl font-bold text-black dark:text-white mb-2">
                        Let&apos;s build something amazing
                    </h3>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed">
                        Have a project in mind or just want to say hi? Fill out the form and I&apos;ll get back to you as soon as possible.
                    </p>
                </div>

                <div className="flex flex-col gap-3">
                    {contactInfo.map(({ icon, label, value, color }) => (
                        <div
                            key={label}
                            className="flex items-center gap-4 p-4 rounded-xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-100 dark:border-neutral-700"
                        >
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${color}`}>
                                {icon}
                            </div>
                            <div className="min-w-0">
                                <div className="text-xs text-neutral-400 mb-0.5">{label}</div>
                                <div className="text-sm font-medium text-neutral-700 dark:text-neutral-200 break-all">{value}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right: form */}
            <div className="p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-800 border border-neutral-100 dark:border-neutral-700 shadow-sm">
                <form ref={formRef} action={sendEmailAction} className="flex flex-col gap-4">
                    <div className="flex flex-col sm:flex-row gap-4">
                        <LabelInputContainer>
                            <Label htmlFor="firstname">First name</Label>
                            <Input id="firstname" name="firstname" placeholder="Son" type="text" required />
                        </LabelInputContainer>
                        <LabelInputContainer>
                            <Label htmlFor="lastname">Last name</Label>
                            <Input id="lastname" name="lastname" placeholder="Nguyen" type="text" required />
                        </LabelInputContainer>
                    </div>
                    <LabelInputContainer>
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" name="email" placeholder="you@example.com" type="email" required />
                    </LabelInputContainer>
                    <LabelInputContainer>
                        <Label htmlFor="message">Your Message</Label>
                        <Textarea className="h-32 resize-none" name="message" placeholder="Tell me about your project..." required />
                    </LabelInputContainer>
                    <SubmitButton />
                </form>
            </div>

            <AlertDialog open={open}>
                <AlertDialogContent className="bg-white dark:bg-slate-950">
                    <AlertDialogHeader>
                        <AlertDialogTitle>{message}</AlertDialogTitle>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel onClick={handleCloseDialog}>Close</AlertDialogCancel>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}

const BottomGradient = () => (
    <>
        <span className="absolute inset-x-0 -bottom-px block h-px w-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 transition duration-500 group-hover/btn:opacity-100" />
        <span className="absolute inset-x-10 -bottom-px mx-auto block h-px w-1/2 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-0 blur-sm transition duration-500 group-hover/btn:opacity-100" />
    </>
);

const LabelInputContainer = ({
    children,
    className,
}: {
    children: React.ReactNode;
    className?: string;
}) => (
    <div className={cn("flex w-full flex-col gap-1.5", className)}>
        {children}
    </div>
);
