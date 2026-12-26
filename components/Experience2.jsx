import React, { useState } from 'react'
import { workExperiences } from "./constants/index2"
import RiseOnScroll from './ui/RiseOnScroll'
import { Spotlight } from './ui/Spotlight'

const Experience2 = () => {
    const [animationName, setAnimationName] = useState('Idle2')

    return (
        <section id="work" className="relative min-h-screen overflow-visible my-20 xl:mb-20 mx-2 sm:mx-7 xl:mx-28" >
            <div className="absolute inset-0 overflow-visible">
                <Spotlight className="opacity-70 left-[20rem] md:left-[40rem] xl:left-[70rem]" direction="left" />
            </div>
            <div className='w-full text-white relative z-[1]' >
                <RiseOnScroll delay={0.2}>
                    <h1 className="heading mb-22 mt-10">
                        Professional{" "}
                        <span className="text-purple">Experience</span>
                    </h1>
                </RiseOnScroll>

                <div className='work-container lg:flex lg:items-start'>


                    <div className='work-content items-center justify-start flex'>
                        <div className='sm:py-10 py-5 sm:px-5 px-2.5 flex-auto'>
                            <div className=''>
                                {workExperiences.map
                                    (({ id, icon, iconBg, badgeText, name, pos, duration, title, animation }, index) =>
                                    (
                                        <div key={id} className='work-content_container group'
                                            onClick={() => setAnimationName(animation)}
                                            onPointerOver={() => setAnimationName(animation)}
                                            onPointerOut={() => setAnimationName("Idle2")}
                                        >
                                            <div className='flex flex-col h-full justify-start items-center py-2'>
                                                <RiseOnScroll delay={0.3 + (index * 0.1)}>
                                                    <div className={`work-content_logo ${iconBg || ''}`}>
                                                        {icon ? (
                                                            <img src={icon} alt={`${name} logo`} className='w-full h-full object-contain rounded-2xl' />
                                                        ) : (
                                                            <div className='w-full h-full rounded-2xl bg-purple/15 border border-purple/40 flex items-center justify-center text-purple font-bold text-xl'>
                                                                {badgeText || name.charAt(0)}
                                                            </div>
                                                        )}
                                                    </div>
                                                </RiseOnScroll>
                                                <div className='work-content_bar' />
                                            </div>

                                            <div className='sm:p-5 px-2.5 py-5'>
                                                <RiseOnScroll delay={0.4 + (index * 0.1)}>
                                                    <p className='font-bold text-white-800'>
                                                        {name}
                                                    </p>
                                                </RiseOnScroll>

                                                <RiseOnScroll delay={0.5 + (index * 0.1)}>
                                                    <div className='space-y-1 mb-5'>
                                                        <p className='text-sm font-medium'>{pos}</p>
                                                        <p className='text-sm text-gray-400'>{duration}</p>
                                                    </div>
                                                </RiseOnScroll>

                                                <RiseOnScroll delay={0.6 + (index * 0.1)}>
                                                    {title.length > 1 ? (
                                                        <ul className='space-y-2 text-white-200 group-hover:text-white transition ease-in-out duration-500'>
                                                            {title.map((line, i) => (
                                                                <li key={i} className='flex items-start gap-2.5 text-sm leading-relaxed'>
                                                                    <span className='mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-purple' />
                                                                    <span>{line}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    ) : (
                                                        <div className='space-y-2 group-hover:text-white transition ease-in-out duration-500'>
                                                            {title.map((line, i) => (
                                                                <p key={i} className='text-sm'>
                                                                    {line}
                                                                </p>
                                                            ))}
                                                        </div>
                                                    )}
                                                </RiseOnScroll>
                                            </div>
                                        </div>
                                    ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Experience2