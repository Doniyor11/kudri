import { Flex, Loader, Text } from "@mantine/core"
import dayjs from "dayjs"
import { EmblaCarouselType, EmblaOptionsType, EngineType } from "embla-carousel"
import useEmblaCarousel from "embla-carousel-react"
import { useCallback, useEffect, useRef, useState } from "react"

import { ReactComponent as IconNetwork } from "@/shared/assets/images/icon-network.svg"
import { getValueFromGivenObjectByKey } from "@/shared/libs/utils.ts"
import { Comment, getMasterComments } from "@/shared/ui/comments/api.ts"

import "./index.css"

type PropType = {
	options?: EmblaOptionsType
	masterId: number
}

export const Comments = ({ options, masterId }: PropType) => {
	const scrollListenerRef = useRef<() => void>(() => undefined)
	const listenForScrollRef = useRef(true)
	const hasMoreToLoadRef = useRef(true)

	const [comments, setComments] = useState<Comment[]>([])
	const [hasMoreToLoad, setHasMoreToLoad] = useState(true)
	const [loadingMore, setLoadingMore] = useState(false)
	const [page, setPage] = useState(0)

	const [emblaRef, emblaApi] = useEmblaCarousel({
		...options,
		watchSlides: (emblaApi) => {
			const reloadEmbla = (): void => {
				const oldEngine = emblaApi.internalEngine()

				emblaApi.reInit()
				const newEngine = emblaApi.internalEngine()
				const copyEngineModules: (keyof EngineType)[] = [
					"scrollBody",
					"location",
					"offsetLocation",
					"previousLocation",
					"target",
				]
				copyEngineModules.forEach((engineModule) => {
					Object.assign(newEngine[engineModule], oldEngine[engineModule])
				})

				newEngine.translate.to(oldEngine.location.get())
				const { index } = newEngine.scrollTarget.byDistance(0, false)
				newEngine.index.set(index)
				newEngine.animation.start()

				setLoadingMore(false)
				listenForScrollRef.current = true
			}

			const reloadAfterPointerUp = (): void => {
				emblaApi.off("pointerUp", reloadAfterPointerUp)
				reloadEmbla()
			}

			const engine = emblaApi.internalEngine()

			if (hasMoreToLoadRef.current && engine.dragHandler.pointerDown()) {
				const boundsActive = engine.limit.reachedMax(engine.target.get())
				engine.scrollBounds.toggleActive(boundsActive)
				emblaApi.on("pointerUp", reloadAfterPointerUp)
			} else {
				reloadEmbla()
			}
		},
	})

	const fetchComments = async (pageNumber: number) => {
		if (!masterId) return
		setLoadingMore(true)
		try {
			const response = await getMasterComments({
				master_id: masterId,
				offset: pageNumber,
				limit: 10,
			})
			if (response?.length === 0) {
				setHasMoreToLoad(false)
				return
			}

			setComments((prev) => {
				return [...prev, ...response].filter((i, index, list) => {
					return list.findIndex((j) => j.comment_id === i.comment_id) === index
				})
			})
		} finally {
			setLoadingMore(false)
			setHasMoreToLoad(false)
		}
	}

	useEffect(() => {
		fetchComments(page)
	}, [page])

	const onScroll = useCallback(
		(emblaApi: EmblaCarouselType) => {
			if (!listenForScrollRef.current) return
			const lastSlideIndex = emblaApi.slideNodes().length - 1
			const lastSlideInView = emblaApi.slidesInView().includes(lastSlideIndex)

			if (lastSlideInView && hasMoreToLoadRef.current) {
				listenForScrollRef.current = false
				setPage((prevPage) => prevPage + 1)
				setTimeout(() => (listenForScrollRef.current = true), 1000)
			}
		},
		[loadingMore],
	)

	const addScrollListener = useCallback(
		(emblaApi: EmblaCarouselType) => {
			scrollListenerRef.current = () => onScroll(emblaApi)
			emblaApi.on("scroll", scrollListenerRef.current)
		},
		[onScroll],
	)

	useEffect(() => {
		if (!emblaApi) return
		addScrollListener(emblaApi)
	}, [emblaApi])

	useEffect(() => {
		hasMoreToLoadRef.current = hasMoreToLoad
	}, [hasMoreToLoad])

	return (
		<Flex direction={"column"}>
			<div className={"comments-header"}>
				<Text component={"p"}>
					<IconNetwork />
					Отзывы
				</Text>
				<Text component={"p"}>{comments?.length} Отзывов</Text>
			</div>
			<div>
				<div className="embla">
					<div className="embla__viewport" ref={emblaRef}>
						<div className="embla__container">
							{comments.map((item) => (
								<div className="embla__slide" key={item.comment_id}>
									<div className="embla__slide__number">
										<Text component={"p"} className={"name"} lineClamp={1}>
											{`${getValueFromGivenObjectByKey(
												item,
												"full_name",
											)}, ${getValueFromGivenObjectByKey(item, "user_tg_id")}`}
										</Text>
										<Text className={"item-date"} lineClamp={1}>
											{getValueFromGivenObjectByKey(item, "created_at", "")
												? dayjs(
														new Date(
															getValueFromGivenObjectByKey(item, "created_at"),
														),
												  ).format("DD MMMM YYYY, HH:mm")
												: "-"}
										</Text>
										<Text span className={"comment"} fz="sm" lineClamp={6}>
											{getValueFromGivenObjectByKey(item, "comment")}
										</Text>
									</div>
								</div>
							))}
							{hasMoreToLoad && (
								<div className={"embla-infinite-scroll"}>
									<Loader color={"#FF90E0"} variant="dots" size={"md"} />
								</div>
							)}
						</div>
					</div>
				</div>
			</div>
		</Flex>
	)
}
