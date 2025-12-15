import { ArrowUpRight } from "lucide-react"

import { contacts } from "./contact-list"

export function Contact() {
	return (
		<section className="px-4 py-5 text-center md:px-43">
			<div className="space-y-2">
				<h1 className="text-purple text-subtitle">Contato</h1>
				<h3 className="font-asap font-bold text-gray-100 text-title-md">
					Gostou do meu trabalho?
				</h3>
				<p className="text-gray-100 text-md">
					Entre em contato ou acompanhe as minahs redes socias!
				</p>
			</div>

			<div className="space-y-4 py-14">
				{contacts.map((contact, index) => {
					return (
						<a
							key={index}
							href={contact.href}
							className="group flex items-center gap-3 rounded-lg bg-gray-400 p-5 text-gray-100 hover:outline-2 hover:outline-blue"
						>
							<contact.icon className="size-7 group-hover:text-blue" />
							{contact.title}
							<ArrowUpRight className="ml-auto size-5 text-blue" />
						</a>
					)
				})}

				{/* <div className="group flex items-center gap-3 rounded-lg bg-gray-400 p-5 text-gray-100 hover:outline-2 hover:outline-blue">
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
				</div> */}
			</div>
		</section>
	)
}
