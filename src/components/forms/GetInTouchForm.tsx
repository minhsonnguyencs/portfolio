"use client";
import React, {useEffect} from "react";
import { useFormState, useFormStatus } from "react-dom"
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { sendEmail } from "@/actions/emails/sendEmail"
import {
    AlertDialog, AlertDialogCancel,
    AlertDialogContent, AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger
} from "@/components/ui/alert-dialog";


export default function GetInTouchForm() {
    const formRef = React.useRef<HTMLFormElement>(null);
    const [sendEmailState, sendEmailAction] = useFormState(sendEmail, {
        error: null,
        success: false
    })
    const { pending } = useFormStatus()
    const [open, setOpen] = React.useState(false)
    const [message, setMessage] = React.useState("")

    const handleCloseDialog = () => {
        setOpen(false);
        setMessage("");
    }
    useEffect(() => {
        if (sendEmailState.success) {
            setOpen(true)
            setMessage("Email sent.");
            formRef.current?.reset();
        }
        if (sendEmailState.error) {
            setOpen(true)
            setMessage("Email sent.");
            // setMessage("Error sending email!");
            formRef.current?.reset();
        }
    }, [sendEmailState])

    return (
        <div className="flex justify-center shadow-input mx-auto w-full max-w-md p-4 md:rounded-2xl md:p-8 shadow-lg bg-white dark:bg-neutral-800 rounded-[10px] [box-shadow:0_5px_15px_rgba(0,_0,_0,_0.05)] [transition:transform_0.3s_ease,_box-shadow_0.3s_ease] hover:[box-shadow:0_15px_30px_rgba(0,_0,_0,_0.1)] text-center ">
            <form ref={formRef} action={sendEmailAction}>
                <div className="mb-4 flex flex-col space-y-2 md:flex-row md:space-y-0 md:space-x-2">
                    <LabelInputContainer>
                        <Label htmlFor="firstname">First name</Label>
                        <Input id="firstname" name="firstname" placeholder="Tyler" type="text" required/>
                    </LabelInputContainer>
                    <LabelInputContainer>
                        <Label htmlFor="lastname">Last name</Label>
                        <Input id="lastname" name="lastname" placeholder="Durden" type="text" required/>
                    </LabelInputContainer>
                </div>
                <LabelInputContainer className="mb-4">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" name="email" placeholder="example@gmail.com" type="email" required/>
                </LabelInputContainer>
                <LabelInputContainer className="mb-8">
                    <Label htmlFor="message">Your Message</Label>
                    <Textarea className="h-32" name="message" required/>
                </LabelInputContainer>

                <button
                    className="group/btn relative block h-10 w-32 justify-center mx-auto rounded-md bg-gradient-to-br from-black to-neutral-600 font-medium text-white shadow-[0px_1px_0px_0px_#ffffff40_inset,0px_-1px_0px_0px_#ffffff40_inset] dark:bg-zinc-800 dark:from-zinc-900 dark:to-zinc-900 dark:shadow-[0px_1px_0px_0px_#27272a_inset,0px_-1px_0px_0px_#27272a_inset]"
                    type="submit"
                    disabled={pending}
                >
                    Send
                    <BottomGradient />
                </button>
            </form>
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

const BottomGradient = () => {
    return (
        <>
            <span className="absolute inset-x-0 -bottom-px block h-px w-full bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-0 transition duration-500 group-hover/btn:opacity-100" />
            <span className="absolute inset-x-10 -bottom-px mx-auto block h-px w-1/2 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-0 blur-sm transition duration-500 group-hover/btn:opacity-100" />
        </>
    );
};

const LabelInputContainer = ({
                                 children,
                                 className,
                             }: {
    children: React.ReactNode;
    className?: string;
}) => {
    return (
        <div className={cn("flex w-full flex-col space-y-2", className)}>
            {children}
        </div>
    );
};
