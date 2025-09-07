"use client";

import React from 'react';
// import Waves from './ui/Waves';
import RiseOnScroll from './ui/RiseOnScroll';
import MagicButton from './MagicButton';




// EmailJS credentials
// Public key: kqQOE6NdiMFHanr5l
// Template ID: template_qnfqr2p
// Service ID: service_7e1fwg7

const Contact = () => {

    return (
        <section id="contact" className="relative w-full lg:min-h-screen">
            {/* Base container that fills the entire viewport */}
            <div className="absolute inset-0 w-full h-full overflow-hidden">
                {/* Large animated gradient blobs */}
                <div className="absolute -top-32 -left-32 w-[36rem] h-[36rem] rounded-full bg-gradient-to-br from-purple-600 via-pink-500 to-indigo-500 opacity-30 filter blur-3xl transform scale-100 animate-pulse" />
                <div className="absolute -bottom-28 -right-28 w-[28rem] h-[28rem] rounded-full bg-gradient-to-tr from-cyan-400 via-blue-400 to-indigo-600 opacity-25 filter blur-2xl transform scale-[1.02] animate-bounce" />
                {/* Soft dark overlay to keep form readable */}
                <div className="absolute inset-0 bg-black/40 pointer-events-none" />
            </div>

            {/* Content overlay */}
            <div className="relative w-full min-h-screen flex items-center justify-center px-10 sm:px-2">
                <div className="w-full max-w-2xl bg-black/80 backdrop-blur-sm p-8 rounded-3xl mt-24 mb-24">
                    <RiseOnScroll>
                        <h3 className='justify-center items-center text-center head-text'>Let's Talk</h3>
                    </RiseOnScroll>

                    <RiseOnScroll delay={0.2}>
                        <p className='md:text-lg text-white-600 mt-3 xs:text-xs sm:text-sm text-center md:px-14'>
                            What led you here? What are you looking for? I would love to hear from you over a virtual coffee chat!
                        </p>
                    </RiseOnScroll>

                    <RiseOnScroll delay={0.3}>
                        <div className='flex justify-center items-center mt-12'>
                            <MagicButton
                                title="Connect on LinkedIn"
                                position="right"
                                handleClick={() => window.open("https://www.linkedin.com/in/revanth-gudimetla-9a2567280/", "_blank")}
                            />
                        </div>
                    </RiseOnScroll>
                </div>
            </div>


        </section>
    );
};

export default Contact;
