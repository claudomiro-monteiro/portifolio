// import AutoHeight from "embla-carousel-auto-height"
import useEmblaCarousel from "embla-carousel-react"
import { ChevronLeftCircle, ChevronRightCircle, Circle } from "lucide-react"
import { useCallback, useEffect, useState } from "react"
import { images } from "./carousel-images"

export function EmblaCarousel() {
	const [emblaRef, emblaApi] = useEmblaCarousel(
		{ loop: false, align: "start" }
		// [AutoHeight()]
	)
	const [selectedIndex, setSelectedIndex] = useState(0)
	const [scrollSnaps, setScrollSnaps] = useState<number[]>([])

	const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
	const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])
	const [prevBtnDisabled, setPrevBtnDisabled] = useState(true)
	const [nextBtnDisabled, setNextBtnDisabled] = useState(true)

	const onSelect = useCallback(() => {
		if (!emblaApi) return
		setSelectedIndex(emblaApi.selectedScrollSnap())
		setPrevBtnDisabled(!emblaApi.canScrollPrev())
		setNextBtnDisabled(!emblaApi.canScrollNext())
	}, [emblaApi])

	useEffect(() => {
		if (!emblaApi) return
		setScrollSnaps(emblaApi.scrollSnapList())
		emblaApi.on("select", onSelect)
		onSelect()
	}, [emblaApi, onSelect])

	//[--slide-height:19rem]
	// [--slide-size-lg:calc(100%/3)]
	// [--slide-size-sm:50%]
	// [--slide-size:100%]
	// [--slide-spacing-lg:2rem]
	// [--slide-spacing-sm:1.6rem]
	// [--slide-spacing:1rem]

	return (
		<div className="mx-auto max-w-[330px] [--slide-height:400px] [--slide-size-lg:calc(100%/3)] [--slide-size-sm:50%] [--slide-size:100%] [--slide-spacing-lg:2rem] [--slide-spacing-sm:1.6rem] [--slide-spacing:0.5rem] md:max-w-7xl">
			{/* Viewport */}
			<div ref={emblaRef} className="overflow-hidden">
				{/* Container */}
				<div className="backface-hidden ml-[calc(--slide-spacing*-1)] flex touch-pan-y touch-pinch-zoom md:ml-[calc(--slide-spacing-sm*-1)] xl:ml-[calc(--slide-spacing-lg*-1)]">
					{images.map((repo, index) => (
						<div
							key={index}
							className="min-w-0 flex-[0_0_var(--slide-size)] pl-(--slide-spacing) md:flex-[0_0_var(--slide-size-sm)] md:pl-(--slide-spacing-sm) xl:flex-[0_0_var(--slide-size-lg)] xl:pl-(--slide-spacing-lg)"
						>
							<div className="flex flex-col gap-5 rounded-md bg-gray-400 p-3 text-start">
								<img src={repo.img} alt="" className="rounded-md" />
							</div>
							<span className="mt-5 flex flex-col text-start text-gray-100">
								<span className="font-asap font-semibold text-subtitle">
									{repo.title}
								</span>
								<span className="text-md">{repo.text}</span>
							</span>
						</div>
					))}
				</div>
			</div>

			{/* Controls */}
			<div className="mt-[1.8rem] grid grid-cols-[auto_1fr] justify-between gap-2">
				<div className="grid grid-cols-2 items-center gap-2">
					<button
						type="button"
						disabled={prevBtnDisabled}
						onClick={scrollPrev}
						className="text-gray-100 disabled:text-gray-300"
					>
						<ChevronLeftCircle />
					</button>
					<button
						type="button"
						onClick={scrollNext}
						disabled={nextBtnDisabled}
						className="text-gray-100 disabled:text-gray-300"
					>
						<ChevronRightCircle />
					</button>
				</div>

				{/* Dots */}
				<div className="flex flex-wrap items-center justify-end gap-2">
					{scrollSnaps.map((_, index) => (
						<div key={index}>
							<Circle
								className={`${selectedIndex === index ? "text-gray-100" : "text-gray-300"} size-4 stroke-3`}
							/>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}
