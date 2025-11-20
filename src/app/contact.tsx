import {
	ArrowUpRight,
	GithubIcon,
	InstagramIcon,
	LinkedinIcon,
	MailIcon,
} from "lucide-react"

export function Contact() {
	return (
		<section className="px-4 py-18 text-center md:px-43">
			<div className="space-y-2">
				<h1 className="text-purple text-subtitle">Contato</h1>
				<h3 className="font-bold text-gray-100 text-title-md">
					Gostou do meu trabalho?
				</h3>
				<p className="text-gray-100">
					Entre em contato ou acompnhe as minahs redes socias!
				</p>
			</div>

			<div className="space-y-4 py-14">
				<div className="group flex items-center gap-3 rounded-lg bg-gray-400 p-5 text-gray-100 hover:outline-2 hover:outline-blue">
					<LinkedinIcon className="size-7 group-hover:text-blue" />
					Linkedin
					<ArrowUpRight className="ml-auto size-5 text-blue" />
				</div>

				<div className="group flex items-center gap-3 rounded-lg bg-gray-400 p-5 text-gray-100 hover:outline-2 hover:outline-blue">
					<InstagramIcon className="size-7 group-hover:text-blue" />
					Instagram
					<ArrowUpRight className="ml-auto size-5 text-blue" />
				</div>

				<div className="group flex items-center gap-3 rounded-lg bg-gray-400 p-5 text-gray-100 hover:outline-2 hover:outline-blue">
					<GithubIcon className="size-7 group-hover:text-blue" />
					Github
					<ArrowUpRight className="ml-auto size-5 text-blue" />
				</div>

				<div className="group flex items-center gap-3 rounded-lg bg-gray-400 p-5 text-gray-100 hover:outline-2 hover:outline-blue">
					<MailIcon className="size-7 group-hover:text-blue" />
					E-mail
					<ArrowUpRight className="ml-auto size-5 text-blue" />
				</div>
			</div>
		</section>
	)
}
