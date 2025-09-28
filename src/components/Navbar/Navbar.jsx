import React from 'react';
import Link from '../Link/Link';

const items = [
  {
    id: 1,
    name: "Google",
    url: "https://www.google.com"
  },
  {
    id: 2,
    name: "GitHub",
    url: "https://github.com"
  },
  {
    id: 3,
    name: "Stack Overflow",
    url: "https://stackoverflow.com"
  },
  {
    id: 4,
    name: "React",
    url: "https://react.dev"
  },
  {
    id: 5,
    name: "MDN Web Docs",
    url: "https://developer.mozilla.org"
  }
];


const Navbar = () => {
    return (
        <nav>

            <ul className='flex gap-5 items-center justify-center p-2'>
                {
                    items.map( route => <Link key={route.id} route={route}></Link> )
                }
            </ul>

            {/* <ul className='flex gap-5 items-center justify-center p-2'>
                {
                    items.map( route => <li> <a href={route.url}>{route.name}</a> </li> )
                }
            </ul> */}

            {/* <ul className='flex gap-5 items-center justify-center p-2'>
                <li> <a href="">Home</a> </li>
                <li> <a href="">Abount</a> </li>
                <li> <a href="">Blog</a> </li>
                <li> <a href="">Contact</a> </li>
            </ul> */}
        </nav>
    );
};

export default Navbar;