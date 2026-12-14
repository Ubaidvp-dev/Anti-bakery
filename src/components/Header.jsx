import React from 'react'
const navLinks = [
  {id:1,href:"#",value:"Home"},
  {id:2,href:"#",value:"Menu"},
  {id:3,href:"#",value:"About"},
  {id:4,href:"#",value:"Contact"}
];
const Header = () => {
  return (
    <div className='bg-white text-gray flex h-20 justify-around items-center sticky z-[999] top-0'>
        <h1 className='text-5xl  text-primary font-script'>Anti</h1>
        <ul className='flex gap-20 text-sm '>
          {navLinks.map((e)=>{
            return(
              <a key={e.id} href={e.href}>{e.value}</a>
            )
          })}
        </ul>
        <button className='btn-primary px-6 py-2 rounded-full'>Login</button>
    </div>
  )
}

export default Header
