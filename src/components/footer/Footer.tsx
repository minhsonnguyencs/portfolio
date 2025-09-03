import {Hexagon} from "lucide-react"
import {Footer} from "@/components/ui/footer"
import {LuLinkedin, LuGithub} from "react-icons/lu";

export default function FooterOne() {
    return (
        <div className="w-full">
            <Footer
                logo={<Hexagon className="h-10 w-10"/>}
                brandName="Son Nguyen"
                socialLinks={[
                    {
                        icon: <LuLinkedin className="h-5 w-5"/>,
                        href: "https://www.linkedin.com/in/minhsonnguyencs",
                        label: "Twitter",
                    },
                    {
                        icon: <LuGithub className="h-5 w-5"/>,
                        href: "https://github.com/minhsonnguyencs",
                        label: "GitHub",
                    },
                ]}
                mainLinks={[
                    // {href: "/services", label: "Services"},
                    {href: "/#basic-info", label: "About"},
                    {href: "/blog", label: "Blog"},
                    {href: "/contact", label: "Contact"},
                ]}
                legalLinks={[
                    {href: "/privacy", label: "Privacy"},
                    {href: "/terms", label: "Terms"},
                ]}
                copyright={{
                    text: "© 2025 Son Nguyen",
                    license: "All rights reserved",
                }}
            />
        </div>
    )
}

