import React from "react"
import FooterItem from './FooterItem';

const Footer = () => {
    return (
        <footer className="bg-white rounded-lg shadow-sm m-4 dark:bg-primary-800">
    <div className="w-full mx-auto max-w-screen-xl p-4 md:flex md:items-center md:justify-between">
      <span className="text-sm text-primary-500 sm:text-center dark:text-primary-400">
        © 2025 {""} 
        <a href="https://diabetvita.com/" className="hover:underline">DiabetVita</a>
    </span>
    <ul className="flex flex-wrap items-center mt-3 text-sm font-medium text-primary-500 dark:text-primary-400 sm:mt-0">
        <li>
            <FooterItem href="/" label="INICIO" />
        </li>
        <li className="ml-4">
            <FooterItem href="/productos" label="PRODUCTOS" />
        </li>
        <li className="ml-4">
            <FooterItem href="/recetas" label="RECETAS" />
        </li>
        <li className="ml-4"> 
            <FooterItem href="/contacto" label="CONTACTO" />
        </li>
    </ul>
    </div>
</footer>

    )
}

export default Footer;