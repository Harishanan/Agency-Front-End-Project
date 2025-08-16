import React from 'react'
import assets from '../assets/assets'

const Services = () => {

    const servicesData = [
        {
            title: 'Advertising',
            description: 'We turn bold ideas into powerful digital solutions that drive results.',
            icon: assets.ads_icon
        },
        {
            title: 'Content Marketing',
            description: 'We help you execute your plan and drive results.',
            icon: assets.marketing_icon
        },
        {
            title: 'Content Writing',
            description: 'We help you create a marketing strategy that drives results.',
            icon: assets.content_icon
        },
        {
            title: 'Social Media',
            description: 'We help you build a strong social media presence and engage with your audience.',
            icon: assets.social_icon
        }
    ]

    
  return (
    <div>

        <img src={assets.bgImage2} alt='' className='absolute -top-110 -left-70 
        -z-1 dark:hidden' />

    </div>
  )
}

export default Services