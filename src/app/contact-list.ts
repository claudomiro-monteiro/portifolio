import {
	GithubIcon,
	InstagramIcon,
	LinkedinIcon,
	type LucideIcon,
	MailIcon,
} from "lucide-react"

type Contact = {
	href: string
	icon: LucideIcon
	title: string
}

export const contacts: Contact[] = [
	{
		href: "https://www.linkedin.com/in/claudomiro-monteiro-3ab959a6",
		icon: LinkedinIcon,
		title: "Linkedin",
	},
	{
		href: "https://www.instagram.com/claudomiro_monteiro",
		icon: InstagramIcon,
		title: "Instagram",
	},
	{
		href: "https://github.com/claudomiro-monteiro/claudomiro-monteiro",
		icon: GithubIcon,
		title: "Github",
	},
	{
		href: "mailto:claudomiromonteiro@gmail.com?subject=Vindo do Portfolio$body=Olá, gostaria de conhecer mais seu trabalho.",
		icon: MailIcon,
		title: "E-mail",
	},
]
