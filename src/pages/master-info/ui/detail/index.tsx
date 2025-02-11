import {
	ActionIcon,
	Box,
	Button,
	Center,
	Flex,
	Image,
	Switch,
	Text,
} from "@mantine/core"
import cx from "clsx"
import dayjs from "dayjs"
import { EmblaOptionsType } from "embla-carousel"
import { Map } from "leaflet"
import { Ref, useMemo, useRef } from "react"
import { Case, Else, If, Switch as SwitchIf, Then, When } from "react-if"
import { Marker } from "react-leaflet"
import { useNavigate, useParams } from "react-router-dom"

import { useMasterInfoStore } from "@/pages/master-info/model"

import { MapWrapper } from "@/widgets/map-wrapper"

import { ReactComponent as IconArrow } from "@/shared/assets/images/icon-arrow-left.svg"
import { ReactComponent as IconCalendar } from "@/shared/assets/images/icon-calender.svg"
import { ReactComponent as IconHeart } from "@/shared/assets/images/icon-heart.svg"
import { ReactComponent as IconPin } from "@/shared/assets/images/icon-pin.svg"
import { ReactComponent as IconStar } from "@/shared/assets/images/icon-star.svg"
import { AppPages } from "@/shared/constants/routes.ts"
import { getValueFromGivenObjectByKey } from "@/shared/libs/utils.ts"
import { useViewerStore } from "@/shared/stores/viewer"
import { useMasterCurrency } from "@/shared/stores/viewer/query.ts"
import { Comments } from "@/shared/ui/comments"
import { Loader } from "@/shared/ui/loader"

import {
	useFavoritesCreateMutation,
	useFavoritesDeleteMutation,
	useGetMasterDetailQuery,
	useOrdersCreateMutation,
} from "../../model/query.ts"
import s from "./styles.module.scss"

const OPTIONS: EmblaOptionsType = {
	dragFree: true,
	containScroll: "keepSnaps",
	watchSlides: false,
	watchResize: false,
}

const MasterInfoPage = () => {
	const params = useParams()
	const navigate = useNavigate()
	const ref = useRef<Map>()

	const [userTgInfo] = useViewerStore((s) => [s.userTgInfo])

	const { data, isLoading, isError } = useGetMasterDetailQuery({
		master_id: Number(params.id),
		tg_id: userTgInfo?.id,
	})
	const { mutate, isLoading: isOrderCreateLoading } = useOrdersCreateMutation({
		onSuccess: () => {
			navigate(AppPages.RootPage)
			clearOrderValues()
		},
	})

	const { mutate: createFavorite } = useFavoritesCreateMutation()
	const { mutate: deleteFavorite } = useFavoritesDeleteMutation()
	const { data: currency } = useMasterCurrency(data?.tg_id)

	const [updateOrderValues, clearOrderValues, orderValues] = useMasterInfoStore(
		(s) => [s.updateOrderValues, s.clearOrderValues, s.orderValues],
	)

	const validDates = useMemo(() => {
		return orderValues.order_date && orderValues.start_time
	}, [orderValues.order_date, orderValues.start_time])

	const validOrderValues = useMemo(() => {
		return orderValues.service_id && validDates
	}, [orderValues.service_id])

	const handleCreateOrder = () => {
		if (!validOrderValues) return
		mutate({
			master_id: Number(params.id),
			service_id: orderValues.service_id!,
			order_date: orderValues.order_date!,
			start_time: orderValues.start_time!,
			accepted: false,
			user_id: userTgInfo?.id!,
		})
	}

	return (
		<>
			<When condition={isLoading}>
				<Loader />
			</When>
			<SwitchIf>
				<Case condition={!isError && !!data}>
					<Box className={s.sectionWrapper}>
						<div className={s.imageWrapper}>
							<ActionIcon
								className={cx(s.likeBtn, { [s.active]: data?.is_favorite })}
								variant={"transparent"}
								size={"xl"}
								onClick={() => {
									if (!params.id || !userTgInfo?.id) return
									if (data?.is_favorite) {
										deleteFavorite({
											master_id: Number(params.id),
											tg_id: userTgInfo?.id,
										})
									} else {
										createFavorite({
											master_id: Number(params.id),
											user_id: userTgInfo?.id,
										})
									}
								}}
							>
								<IconHeart />
							</ActionIcon>
							<Image
								radius={"0 0 18px 18px"}
								className={s.image}
								src={data?.image}
								withPlaceholder
								alt={"image-master"}
								width={"100%"}
								height={450}
								fit={"cover"}
							/>
						</div>
						<Box className={cx(s.content, "container")}>
							<Text component={"p"} className={s.name}>
								{getValueFromGivenObjectByKey(data, "name")}{" "}
								<span className={s.point} />
							</Text>
							<Flex m={"10px 0"} align={"center"} gap={12}>
								<Text className={s.info}>
									<IconPin />
									{getValueFromGivenObjectByKey(data, "address")}
								</Text>
								<Text className={s.info}>
									<IconStar />
									Мастер
								</Text>
							</Flex>
							<Text className={s.description} component={"p"}>
								{`${getValueFromGivenObjectByKey(
									data,
									"date_of_birthday",
								)}, ${getValueFromGivenObjectByKey(data, "description")}`}
							</Text>
							<Comments options={OPTIONS} masterId={Number(params.id)} />
							<div className={s.mapWrapper}>
								<Text className={s.address}>
									{getValueFromGivenObjectByKey(data, "address")}
								</Text>
								<div className={s.map}>
									<Button
										className={s.viewBtn}
										disabled={!data?.lat || !data?.lon}
										onClick={() => {
											ref.current?.flyTo([data?.lat!, data?.lon!], 16, {
												duration: 2,
												animate: true,
											})
										}}
									>
										Посмотреть
									</Button>
									<MapWrapper
										ref={ref as Ref<Map> | undefined}
										center={
											data?.lat && data?.lon
												? [data?.lat, data?.lon]
												: [55.75706, 37.618612]
										}
										zoom={10}
									>
										<When condition={data?.lat && data?.lon}>
											<Marker position={[data?.lat!, data?.lon!]} />
										</When>
									</MapWrapper>
								</div>
							</div>
							<div className={s.list}>
								{data?.services.map((item, index) => (
									<div className={s.listItem} key={index}>
										<Text component={"p"}>
											{getValueFromGivenObjectByKey(item, "service_name")}
										</Text>
										<Switch
											checked={orderValues.service_id === item.id}
											onChange={() => {
												clearOrderValues()
												updateOrderValues({
													key: "service_id",
													value:
														item.id === orderValues.service_id ? null : item.id,
												})
											}}
											className={s.switch}
											label={`${getValueFromGivenObjectByKey(item, "price")} ${
												currency || ""
											}`}
											labelPosition={"left"}
											size={"md"}
										/>
									</div>
								))}
							</div>

							<div
								className={cx(s.datePicker, [
									!orderValues.service_id && s.disable,
								])}
								onClick={() => {
									orderValues.service_id &&
										navigate(`${AppPages.ChooseDatePage}/${params.id}`)
								}}
							>
								<Text component={"p"}>
									<IconCalendar />
									<Then>
										<If condition={validDates}>
											<Then>
												{dayjs(orderValues.order_date).format("DD MMMM")}{" "}
												{getValueFromGivenObjectByKey(
													orderValues,
													"start_time",
													"",
												)}
											</Then>
											<Else>Выберите время</Else>
										</If>
									</Then>
								</Text>
								<IconArrow />
							</div>
						</Box>
						<Button
							className={s.sendBtn}
							disabled={!validOrderValues}
							onClick={handleCreateOrder}
							loading={isOrderCreateLoading}
						>
							Записаться
							{validDates &&
								`, ${dayjs(orderValues.order_date).format(
									"DD MMMM",
								)}, ${getValueFromGivenObjectByKey(
									orderValues,
									"start_time",
									"",
								)}`}
						</Button>
					</Box>
				</Case>
				<Case condition={isError}>
					<Center>
						<Text>Ошибка</Text>
					</Center>
				</Case>
				<Case condition={!data}>
					<Center>
						<Text>Нет данных</Text>
					</Center>
				</Case>
			</SwitchIf>
		</>
	)
}

export default MasterInfoPage
