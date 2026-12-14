import { Mail, MapPin, Phone } from 'lucide-react'
import React from 'react'
import { Facebook, Instagram, Youtube } from './icons'

const socials = [
    { label: "Instagram", icon:Instagram, href: "#"},
    { label: "Facebook", icon:Facebook, href: "#"},
    { label: "Youtube", icon:Youtube, href: "#"}
];



const Footer = () => {
  return (
    <footer className='mt-20 border-t border-line'>
        <div className="container-x grid md:grid-cols-2 xl:grid-cols-3 gap-6 py-12">
            <div>
                <h3 className='font-script text-5xl text-primary'>Anti</h3>
                <p className='pt-3'>Baking happiness into every bite.<br/>
                Fresh ingredients, handmade with<br/>
                love.</p>
                 <div className='flex gap-2 pt-4 items-center justify-center' >
                    {socials.map((e)=>{
                        return(
                        <a href="/" className=' size-9 rounded-full bg-ink text-white hover:bg-primary'>
                         <e.icon className="size-4"/>
                        </a>
                        )
                    })}
                 </div>
              

            </div>
            <div className='flex flex-col gap-4'>
                <h4 className='font-bold'>Quick links</h4>
                <a className='hover:text-primary pt-2' href="">Home</a>
                <a className='hover:text-primary' href="">Menu</a>
                <a className='hover:text-primary' href="">About</a>
                <a className='hover:text-primary' href="">Contact</a>
            </div>
            <div className='flex flex-col gap-4'>
                <h3 className='font-bold'>Visit or Talk to Us</h3>
                <p className='flex gap-4'><MapPin/> 123 Sweet Avenue, Bakery Town, USA</p>
                <p className='flex gap-4'><Phone/> +1 234 567 890</p>
                <p className='flex gap-4'><Mail/> hello@anti.com</p>
                <div className='flex gap-4 pt-2'>
                <a href="">Open in Google Maps</a>
                <a href="">Chat on whatsapp</a>
                </div>
                
            </div>

        </div>

    </footer>
  )
}

export default Footer