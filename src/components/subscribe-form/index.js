import React, {useEffect, useState} from "react";
import BrowserOnly from '@docusaurus/BrowserOnly';
import "./subscribe-form.css"

export const SubscribeForm = () => {
    const [email, setEmail] = useState("")

    const onSubmit = (event) => {
        event.preventDefault()
        if (!email.trim()) {
            alert("Please enter your email!")
            return
        }
        alert("Your subscriptions complete!")

        // const response = await fetch("/api/subscribe-to-blog-update", {
        //     method: "POST",
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(data),
        // })
    }

    return (
        <div id="subsribe-form-wrapper" className="subscribe-form-wrapper">
            <BrowserOnly fallback={<div>Loading...</div>}>
                { () => {
                    return (
                        <>
                            <h3>Subscribe for updates</h3>
                            <form onSubmit={onSubmit}>
                                <input
                                    type="email"
                                    value={email}
                                    placeholder="Your email address"
                                    onChange={(evt) => setEmail(evt.target.value)}
                                />
                                <input type="submit" value="Subscribe" />
                            </form>
                        </>
                    )
                } }
            </BrowserOnly>
        </div>
    )
}