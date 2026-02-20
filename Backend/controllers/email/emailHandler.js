

import { resendClient, sender } from "../../config/resend.js"
import { createWelcomeEmailTemplate } from "./emailTemplate.js"
export const sendWelcomeEmail = async (email, name, clientURL) => {
    const { data, error } = await resendClient.emails.send({
        from: `${sender.name} <${sender.email}>`,
        to: email,
        subject: "Welcome to Resume builder",

        html: createWelcomeEmailTemplate(name, clientURL)
    })
    if (error) {
        console.log("error sending in email, error")
        throw new Error("failed to send email")
    }
    console.log("email sent suucessfully ", data)
}