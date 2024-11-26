import {
	ActionIcon,
	Box,
	Button,
	Flex,
	Image,
	Switch,
	Text,
} from "@mantine/core"
import cx from "clsx"
import { useState } from "react"
import { Marker } from "react-leaflet"
import { useNavigate, useParams } from "react-router-dom"

import { MapWrapper } from "@/widgets/map-wrapper"

import { ReactComponent as IconArrow } from "@/shared/assets/images/icon-arrow-left.svg"
import { ReactComponent as IconCalendar } from "@/shared/assets/images/icon-calender.svg"
import { ReactComponent as IconHeart } from "@/shared/assets/images/icon-heart.svg"
import { ReactComponent as IconPin } from "@/shared/assets/images/icon-pin.svg"
import { ReactComponent as IconStar } from "@/shared/assets/images/icon-star.svg"
import ImageMaster from "@/shared/assets/images/image-master-2.png"
import { AppPages } from "@/shared/constants/routes.ts"

import { useGetUserRecordsQuery } from "../api/query.ts"
import s from "./styles.module.scss"

const MasterInfoPage = () => {
	const params = useParams()
	const navigate = useNavigate()

	const [like, setLike] = useState(false)

	const { data } = useGetUserRecordsQuery(params.id)

	console.log(data, "data")
	return (
		<>
			<Box className={s.sectionWrapper}>
				<div className={s.imageWrapper}>
					<ActionIcon
						className={cx(s.likeBtn, { [s.active]: like })}
						variant={"transparent"}
						size={"xl"}
						onClick={() => setLike(!like)}
					>
						<IconHeart />
					</ActionIcon>
					<Image
						radius={"0 0 18px 18px"}
						className={s.image}
						src={ImageMaster}
						alt={"image-master"}
						width={"100%"}
						height={450}
						fit={"cover"}
					/>
				</div>
				<Box className={cx(s.content, "container")}>
					<Text component={"p"} className={s.name}>
						Елена Ямская, 28 <span className={s.point} />
					</Text>
					<Flex m={"10px 0"} align={"center"} gap={12}>
						<Text className={s.info}>
							<IconPin />
							Москва
						</Text>
						<Text className={s.info}>
							<IconStar />
							Мастер
						</Text>
					</Flex>
					<Text className={s.description} component={"p"}>
						В сфере депиляции я уже более 5 лет, обожаю свою работу :) Не делаю
						зону бикини.
					</Text>
					<div
						className={s.datePicker}
						onClick={() => {
							navigate(AppPages.ChooseDatePage)
						}}
					>
						<Text component={"p"}>
							<IconCalendar />
							13 сентября, 16:00
						</Text>
						<IconArrow />
					</div>
					<div className={s.mapWrapper}>
						<Text className={s.address}>ул. Нигодяева 50, дом 4</Text>
						<div className={s.map}>
							<Button className={s.viewBtn}>Посмотреть</Button>
							<MapWrapper
								center={[41.372923997175086, 69.3078789103737]}
								zoom={10}
							>
								<Marker position={[41.372923997175086, 69.3078789103737]} />
							</MapWrapper>
						</div>
					</div>
					<div className={s.list}>
						<div className={s.listItem}>
							<Text component={"p"}>Депиляция ног</Text>
							<Switch
								className={s.switch}
								label={"300₽"}
								labelPosition={"left"}
								size={"md"}
							/>
						</div>
						<div className={s.listItem}>
							<Text component={"p"}>Депиляция лица</Text>
							<Switch
								className={s.switch}
								label={"500₽"}
								labelPosition={"left"}
								size={"md"}
							/>
						</div>
						<div className={s.listItem}>
							<Text component={"p"}>Депиляция подмышек</Text>
							<Switch
								className={s.switch}
								label={"1000₽"}
								labelPosition={"left"}
								size={"md"}
							/>
						</div>
					</div>
				</Box>
				<Button
					className={s.sendBtn}
					onClick={() => {
						navigate(AppPages.RootPage)
					}}
				>
					Записаться, 13 сентября, 16:00
				</Button>
			</Box>
		</>
	)
}

export default MasterInfoPage
