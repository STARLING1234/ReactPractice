import React, { useRef } from 'react'
import emailjs from '@emailjs/browser';
import './index.css';

const Index = () => {
    const form = useRef();

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs
        .sendForm(
            'service_11e1uhu',
            'template_l5lyy4o',
            form.current,
            {
                publicKey:'2FZBcSW8e2xsvbQyI',
            }
        )

        .then(
            () => {
                alert("Email Sent Successfully");
                form.current.reset();
            },

            (error)=>{
                console.log("FAILED...",error.text);
            }
        );
    }

    return (
        <div className="email-container">
            <form 
                ref={form} 
                onSubmit={sendEmail}
                className="email-form"
            >

                <h2>Contact Us</h2>

                <label>Name</label>

                <input
                    type="text"
                    name="user_name"
                    placeholder="Enter name"
                    required
                />

                <label>Email</label>

                <input
                    type="email"
                    name="user_email"
                    placeholder="Enter email"
                    required
                />

                <label>Message</label>

                <textarea
                    name="message"
                    placeholder="Enter message"
                    rows="5"
                    required
                />
                <button type="submit">
                    Send Message
                </button>
            </form>
        </div>
    )
}

export default Index;