import {useId} from "react";

import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import Navbar from "@/components/navbar";
import Image from "next/image";

export default function SignUp() {
    const id = useId();
    return (
        <div className="w-screen h-screen flex flex-col items-center justify-center">
            <Navbar/>
            <div
                className="max-w-screen-2xl p-8  border border-transparent shadow-2xl bg-white dark:bg-neutral-800 rounded-3xl">
                <div className="flex flex-col items-center gap-2 m-4">
                    <div
                        className="flex size-16 shrink-0 items-center justify-center rounded-full"
                        aria-hidden="true"
                    >
                        <Image src="/images/icon.png" alt="logo" width={100} height={100} className="relative"/>
                    </div>
                    <div>
                        <div className="sm:text-center m-2">Sign up</div>
                        <div className="sm:text-center m-2">
                            We just need a few details to get you started.
                        </div>
                    </div>
                </div>

                <form className="space-y-5">
                    <div className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor={`${id}-name`}>Full name</Label>
                            <Input id={`${id}-name`} placeholder="Enter your fullname" type="text" required/>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor={`${id}-email`}>Email</Label>
                            <Input id={`${id}-email`} placeholder="Enter your email" type="email" required/>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor={`${id}-password`}>Password</Label>
                            <Input
                                id={`${id}-password`}
                                placeholder="Enter your password"
                                type="password"
                                required
                            />
                        </div>
                    </div>
                    <Button className="flex m-auto" variant="outline" type="button">
                        Sign up
                    </Button>
                </form>

                <div
                    className="flex my-2 items-center gap-3 before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
                    <span className="text-xs text-muted-foreground">Or</span>
                </div>

                <Button className="flex m-auto my-2" variant="outline">Continue with Google</Button>

                <p className="text-center text-xs text-muted-foreground">
                    By signing up you agree to our{" "}
                    <a className="underline hover:no-underline" href="#">
                        Terms
                    </a>
                    .
                </p>
            </div>
        </div>

    );
}
