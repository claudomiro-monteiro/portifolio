import css from "../assets/css.svg"
import github from "../assets/github.svg"
import html from "../assets/html.svg"
import javascript from "../assets/javascript.svg"
import nodejs from "../assets/nodejs.svg"
import react from "../assets/react.svg"

const tags = [
	{ image: github, title: "Github" },
	{ image: html, title: "HTML" },
	{ image: css, title: "CSS" },
	{ image: javascript, title: "Javascript" },
	{ image: react, title: "React" },
	{ image: nodejs, title: "Node.js" },
]

export function Tags() {
	return (
		<section className="mt-20 mb-16 flex flex-col gap-8 md:flex-row">
			{tags.map((tag, index) => {
				return (
					<div
						key={index}
						className="flex items-center justify-center gap-2 rounded-full bg-gray-400 px-4 py-2"
					>
						<img src={tag.image} alt={tag.title} className="size-6" />
						<span className="font-maven text-base text-gray-100">
							{tag.title}
						</span>
					</div>
				)
			})}
		</section>
	)
}
