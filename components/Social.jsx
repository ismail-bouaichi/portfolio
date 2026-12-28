import Link from 'next/link';
import React from 'react'

import {FaFacebook, FaGithub, FaLinkedinIn, FaTwitter,} from "react-icons/fa"

const socials=[
    {
    name:"GitHub",icon:<FaGithub/>,path:'https://github.com/ismail-bouaichi'
        },
        {
            name:"Facebook",icon:<FaFacebook/>,path:'https://www.facebook.com/ismail.bouaichi/'
                },
                {
                    name:"LinkedIn",icon:<FaLinkedinIn/>,path:'https://www.linkedin.com/in/ismail-bouaichi-971714291/'
                        },
                        {
                            name:"X",icon:<FaTwitter/>,path:'https://x.com/Ismail62331676'
                                },

];
const Social = ({containerStyles,iconStyles}) => {
  return <div className={containerStyles}>
    {socials.map((item,index)=>{
        return<Link key={index} href={item.path} className={iconStyles} aria-label={`Ismail Bouaichi on ${item.name}`} rel="me">
            {item.icon}
        </Link>
    })}
  </div>
}

export default Social
