import { resendClient, sender } from "../lib/resend";



export const sendWelcomeEmail = async (email, name, clientURL) => {
    const {data, error} = await resendClient.emails.send({
        from: `${sender.name} <${sender.email}>`,
        to: email,
        subject: "Welcome to chatify!",
        html: createWelcomeEmailTemplate(name, clientURL),
    });

    if(error){
        console.log("Error sending welcome email", error);
        throw new Error("Failed to send welcome email"); 
    }

    console.log("Email Email sent successfully", data);
}