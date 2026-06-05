"use client"

import Link from "next/link"
import { Apple, Instagram, LinkedIn, Threads, WhatsApp, X, YouTube } from "@aliimam/logos"
import { Facebook, Heart, Mail } from "@aliimam/icons"

import { Theme } from "./theme"

const Behance = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="currentColor"
        viewBox="0 0 16 16"
        {...props}
    >
        <path d="M4.654 3c.461 0 .887.035 1.278.14.39.07.711.216.996.391s.497.426.641.747c.14.32.216.711.216 1.137 0 .496-.106.922-.356 1.242-.215.32-.566.606-.997.817.606.176 1.067.496 1.348.922s.461.957.461 1.563c0 .496-.105.922-.285 1.278a2.3 2.3 0 0 1-.782.887c-.32.215-.711.39-1.137.496a5.3 5.3 0 0 1-1.278.176L0 12.803V3zm-.285 3.978c.39 0 .71-.105.957-.285.246-.18.355-.497.355-.887 0-.216-.035-.426-.105-.567a1 1 0 0 0-.32-.355 1.8 1.8 0 0 0-.461-.176c-.176-.035-.356-.035-.567-.035H2.17v2.31c0-.005 2.2-.005 2.2-.005zm.105 4.193c.215 0 .426-.035.606-.07.176-.035.356-.106.496-.216s.25-.215.356-.39c.07-.176.14-.391.14-.641 0-.496-.14-.852-.426-1.102-.285-.215-.676-.32-1.137-.32H2.17v2.734h2.305zm6.858-.035q.428.427 1.278.426c.39 0 .746-.106 1.032-.286q.426-.32.53-.64h1.74c-.286.851-.712 1.457-1.278 1.848-.566.355-1.243.566-2.06.566a4.1 4.1 0 0 1-1.527-.285 2.8 2.8 0 0 1-1.137-.782 2.85 2.85 0 0 1-.712-1.172c-.175-.461-.25-.957-.25-1.528 0-.531.07-1.032.25-1.493.18-.46.426-.852.747-1.207.32-.32.711-.606 1.137-.782a4 4 0 0 1 1.493-.285c.606 0 1.137.105 1.598.355.46.25.817.532 1.102.958.285.39.496.851.641 1.348.07.496.105.996.07 1.563h-5.15c0 .58.21 1.11.496 1.396m2.24-3.732c-.25-.25-.642-.391-1.103-.391-.32 0-.566.07-.781.176s-.356.25-.496.39a.96.96 0 0 0-.25.497c-.036.175-.07.32-.07.46h3.196c-.07-.526-.25-.882-.497-1.132zm-3.127-3.728h3.978v.957h-3.978z" />
    </svg>
)

const navigation = {
    categories: [
        {
            id: "women",
            name: "Women",

            sections: [
                {
                    id: "about",
                    name: "About",
                    items: [
                        { name: "About", href: "/about" },
                        { name: "Works", href: "/agency/works" },
                        { name: "Pricing", href: "/pricing" },
                    ],
                },
                {
                    id: "features",
                    name: "Features",
                    items: [
                        { name: "Products", href: "/products" },
                        { name: "Agency", href: "/agency" },
                        { name: "Dashboard", href: "/dashboard" },
                    ],
                },
                {
                    id: "products",
                    name: "Products",
                    items: [
                        { name: "DIcons", href: "/products/dicons" },
                        { name: "DShapes", href: "/products/dshapes" },
                        { name: "Graaadients", href: "/products/graaadients" },
                    ],
                },
                {
                    id: "designs",
                    name: "Designs",
                    items: [
                        { name: "Design", href: "/designs" },
                        { name: "Components", href: "/components" },
                        { name: "Blogs", href: "/blogs" },
                    ],
                },
                {
                    id: "other",
                    name: "Others",
                    items: [
                        { name: "Graphic", href: "/graphic" },
                        { name: "3D Icons", href: "/products/3dicons" },
                        { name: "Colors", href: "/products/colors/generate" },
                    ],
                },
                {
                    id: "company",
                    name: "Company",
                    items: [
                        { name: "Contact", href: "/contact" },
                        { name: "Terms", href: "/terms" },
                        { name: "Privacy", href: "/privacy" },
                    ],
                },
            ],
        },
    ],
}

const Underline = `hover:-translate-y-1 border border-dotted rounded-xl p-2.5 transition-transform `

export function Footer() {
    return (
        <footer className="mx-auto mt-20 flex h-full w-full flex-col items-center justify-center">
            <div className="mx-auto w-full max-w-7xl px-6 py-10">
                <div className="border-b border-dotted"> </div>
                <div className="py-10">
                    {navigation.categories.map((category) => (
                        <div
                            key={category.name}
                            className="grid grid-cols-3 flex-row justify-between gap-6 leading-6 md:flex"
                        >
                            {category.sections.map((section) => (
                                <div key={section.name}>
                                    <ul
                                        role="list"
                                        aria-labelledby={`${category.id}-${section.id}-heading-mobile`}
                                        className="flex flex-col space-y-2"
                                    >
                                        {section.items.map((item) => (
                                            <li key={item.name} className="flow-root">
                                                <Link
                                                    href={item.href}
                                                    className="text-sm text-slate-600 hover:text-black md:text-xs dark:text-slate-400 hover:dark:text-white"
                                                >
                                                    {item.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
                <div className="border-b border-dotted"> </div>
            </div>

            <div className="flex flex-wrap justify-center gap-y-6">
                <div className="flex flex-wrap items-center justify-center gap-6 gap-y-4 px-6">
                    <Link
                        aria-label="Logo"
                        href="mailto:contact@designali.in"
                        rel="noreferrer"
                        target="_blank"
                        className={Underline}
                    >
                        <Mail strokeWidth={1.5} className="h-5 w-5" />
                    </Link>
                    <Link
                        aria-label="Logo"
                        href="https://x.com/designali_in"
                        rel="noreferrer"
                        target="_blank"
                        className={Underline}
                    >
                        <X className="h-5 w-5" />
                    </Link>
                    <Link
                        aria-label="Logo"
                        href="https://www.instagram.com/designali.in/"
                        rel="noreferrer"
                        target="_blank"
                        className={Underline}
                    >
                        <Instagram className="h-5 w-5" />
                    </Link>
                    <Link
                        aria-label="Logo"
                        href="https://www.threads.net/designali.in"
                        rel="noreferrer"
                        target="_blank"
                        className={Underline}
                    >
                        <Threads className="h-5 w-5" />
                    </Link>
                    <Link
                        aria-label="Logo"
                        href="https://chat.whatsapp.com/LWsNPcz5BlWDVOha41vzuh"
                        rel="noreferrer"
                        target="_blank"
                        className={Underline}
                    >
                        <WhatsApp className="h-5 w-5" />
                    </Link>
                    <Link
                        aria-label="Logo"
                        href="https://www.behance.net/designali-in"
                        rel="noreferrer"
                        target="_blank"
                        className={Underline}
                    >
                        <Behance className="h-5 w-5" />
                    </Link>
                    <Link
                        aria-label="Logo"
                        href="https://www.facebook.com/designali.agency"
                        rel="noreferrer"
                        target="_blank"
                        className={Underline}
                    >
                        <Facebook className="h-5 w-5" />
                    </Link>
                    <Link
                        aria-label="Logo"
                        href="https://www.linkedin.com/company/designali"
                        rel="noreferrer"
                        target="_blank"
                        className={Underline}
                    >
                        <LinkedIn className="h-5 w-5" />
                    </Link>
                    <Link
                        aria-label="Logo"
                        href="https://www.youtube.com/@designali-in"
                        rel="noreferrer"
                        target="_blank"
                        className={Underline}
                    >
                        <YouTube className="h-5 w-5" />
                    </Link>
                </div>
                <Theme />
            </div>

            <div className="mx-auto mt-10 mb-10 flex flex-col justify-between text-center text-xs md:max-w-7xl">
                <div className="flex flex-row items-center justify-center gap-1 text-slate-600 dark:text-slate-400">
                    <span> © </span>
                    <span>{new Date().getFullYear()}</span>
                    <span>Made with</span>
                    <Heart className="mx-1 h-4 w-4 animate-pulse text-red-600" />
                    <span> by </span>
                    <span className="hover:text-ali dark:hover:text-ali cursor-pointer text-black dark:text-white">
                        <Link
                            aria-label="Logo"
                            className="font-bold"
                            href="https://www.instagram.com/aliimam.in/"
                            target="_blank"
                        >
                            Ali Imam {""}
                        </Link>
                    </span>
                    -
                    <span className="hover:text-ali cursor-pointer text-slate-600 dark:text-slate-400 dark:hover:text-red-600">
                        <Link aria-label="Logo" className="" href="/">
                            Designali
                        </Link>
                    </span>
                </div>
            </div>
        </footer>
    )
}
