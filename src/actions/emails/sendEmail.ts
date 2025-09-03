"use server"
import { Resend } from "resend"
import EmailTemplate from "./EmailTemplate"
interface State {
    error: string | null
    success: boolean
}
export const sendEmail = async (prevState: State, formData: FormData) => {
    const firstname = formData.get("firstname") as string
    const lastname = formData.get("lastname") as string
    const email = formData.get("email") as string
    const message = formData.get("message") as string
    const name = firstname + " " + lastname

    try {
        // const resend = new Resend(process.env.RESEND_API_KEY)
        // await resend.emails.send({
        //     from: email,
        //     to: `${process.env.ADMIN_EMAIL}`,
        //     subject: "Form Submission",
        //     react: EmailTemplate({ name, email, message })
        // })
        return {
            error: null,
            success: true
        }
    } catch (error) {
        console.log(error)
        return {
            error: (error as Error).message,
            success: false
        }
    }
}