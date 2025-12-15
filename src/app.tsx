import { ChevronsDown } from "lucide-react"
import { Contact } from "./app/contact"
import { Services } from "./app/services"
import { Tags } from "./app/tags"
import { Works } from "./app/work"
import avatar from "./assets/avatar.jpg"
import code from "./assets/code.svg"

export function App() {
	return (
		<div className="flex flex-col items-center bg-gray-600">
			<div className="">
				<div className="relative mt-30 mb-14 inline-block">
					<img
						src={avatar}
						alt="avatar"
						className="size-24 rounded-full outline-2 outline-red outline-offset-4"
					/>
					<img src={code} alt="code" className="-right-3 absolute bottom-0" />
				</div>
			</div>

			<div className="flex w-full flex-col gap-5 px-4 text-center text-gray-100 text-subtitle md:px-45">
				<p className="text-title-md">
					Hello world! Meu nome é{" "}
					<span className="text-red">Claudomiro Monteiro</span> e sou{" "}
				</p>
				<span className="font-asap font-bold text-5xl md:text-title-lg">
					Desenvolvedor Fullstack
				</span>
				<p className="">
					Desenvolvo aplicações responsivas e fáceis de usar, construidos com as
					melhores práticas. Minha área de especialização é Fullstack,
					utilizando as melhores ferramentas disponiveis no mercado atualmente,
				</p>
			</div>

			<Tags />

			<span>
				<ChevronsDown className="mb-4 size-8 text-gray-300 sm:mb-10 lg:mb-16" />
			</span>

			<Works />

			<Services />

			<Contact />
		</div>
	)
}
