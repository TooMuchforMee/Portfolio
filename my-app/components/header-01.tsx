import { Header } from "@/components/header"
import { HeroSection04 } from "@/components/hero-04"
import TextScrollSection from "./text-scroll"
import { DemoOne } from "./heo-09"
import ProjectsSection from "./project"
import { LogoMarquee } from "./logo-marquee"

export function Header01() {
    return (
        <div className="flex min-h-screen w-full flex-col">
            <Header />
            <main className="flex-1">
                <HeroSection04 />
                <TextScrollSection />
                <DemoOne />
                <ProjectsSection />
                <LogoMarquee />

                {/* <section className="flex h-screen items-center justify-center">
                    <h1 className="text-4xl font-bold">Section</h1>
                </section> */}
            </main>
        </div>
    )
}
