import { Box, Button, Image, Text } from "@mantine/core"
import cx from "clsx"
import { useEffect } from "react"
import { When } from "react-if"
import { useNavigate } from "react-router-dom"

import ImageMaster from "@/shared/assets/images/image-master.png"
import { AppPages } from "@/shared/constants/routes.ts"
import { useViewerStore } from "@/shared/stores/viewer"
import { Loader } from "@/shared/ui/loader"

import { useCheckUserRoleQuery, useUserGetOrderQuery } from "../api/query.ts"
import s from "./styles.module.scss"

const HomePage = () => {
	const navigate = useNavigate()

	const [userTgInfo, webAppUser] = useViewerStore((s) => [
		s.userTgInfo,
		s.webAppUser,
	])

	const { data } = useUserGetOrderQuery()
	const { mutate, isLoading } = useCheckUserRoleQuery()

	useEffect(() => {
		if (userTgInfo?.id) {
			mutate(userTgInfo?.id)
		}
	}, [userTgInfo?.id])

	console.log(data, "data", isLoading, "isLoading", webAppUser, "webAppUser")

	return (
		<>
			<When condition={isLoading}>
				<Loader />
			</When>
			<Box className={cx(s.sectionWrapper, "container")}>
				<div className={s.content}>
					<Text component={"p"} className={s.label}>
						Мои записи
					</Text>
					<div className={s.cards}>
						<div className={s.card}>
							<Image
								src={ImageMaster}
								alt={"ImageMaster"}
								className={s.image}
								radius={18}
								width={"100%"}
								height={196}
								fit={"cover"}
							/>
							<Text className={s.name} component={"p"}>
								Наталья Вишнева <span className={s.point} />
							</Text>
							<Text className={s.infoText} component={"p"}>
								Депиляция ног, <br /> подмышек 18 августа, 12:00
							</Text>
							<Button onClick={() => navigate("/1")} className={s.btn}>
								Подробности
							</Button>
						</div>
						<div className={cx(s.card, s.disabled)}>
							<Image
								src={ImageMaster}
								alt={"ImageMaster"}
								className={s.image}
								radius={18}
								width={"100%"}
								height={196}
								fit={"cover"}
							/>
							<Text className={s.name} component={"p"}>
								Наталья Вишнева
							</Text>
							<Text className={s.infoText} component={"p"}>
								Депиляция ног, <br /> подмышек 18 августа, 12:00
							</Text>
							<Button className={s.btn}>Подробности</Button>
						</div>
					</div>
				</div>
				<Button
					className={s.bottomBtn}
					onClick={() => navigate(AppPages.AddWorkerPage)}
				>
					Стать мастером
				</Button>
			</Box>
		</>
	)
}

export default HomePage
