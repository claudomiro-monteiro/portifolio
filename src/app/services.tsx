import { MonitorSmartphoneIcon, ServerIcon } from "lucide-react"

export function Services() {
	return (
		<section className="px-4 py-5 text-center md:px-10">
			<h1 className="mb-2 text-red text-subtitle">Meus serviços</h1>
			<h3 className="font-asap font-bold text-gray-100 text-title-md">
				Como posso ajudar no seu negócio
			</h3>

			<div className="grid gap-10 py-14 md:grid-cols-2 md:gap-20">
				<div className="flex flex-col gap-5 rounded-xl bg-gray-500 p-5 hover:outline-2 hover:outline-gray-300">
					<MonitorSmartphoneIcon className="size-12 text-purple" />
					<div className="flex flex-col items-start gap-2 text-gray-100">
						<h1 className="font-bold text-title-md">Websites e Aplicativos</h1>
						<p>Desenvolvimento de interfaces</p>
					</div>
				</div>

				<div className="flex flex-col gap-5 rounded-xl bg-gray-500 p-5 hover:outline-2 hover:outline-gray-300">
					<ServerIcon className="size-12 text-yellow" />
					<div className="flex flex-col items-start gap-2 text-gray-100">
						<h1 className="font-bold text-title-md">API e banco de dados</h1>
						<p>Criação de serviços do sistema</p>
					</div>
				</div>
			</div>
		</section>
	)
}
