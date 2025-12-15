import { EmblaCarousel } from "../components/carousel/carousel"

export function Works() {
	return (
		<section className="px-5 py-5 text-center sm:px-8 lg:px-20">
			<h3 className="mb-2 text-red text-subtitle">Meus trabalhos</h3>
			<h1 className="font-asap font-bold text-gray-100 text-title-md">
				Veja os projetos em destaque
			</h1>

			<div className="py-10">
				<EmblaCarousel />
			</div>
		</section>
	)
}
