import { Box, Button, Image, Text } from "@mantine/core"
import cx from "clsx"
import { useNavigate } from "react-router-dom"

import { ReactComponent as IconPencil } from "@/shared/assets/images/icon-pencil.svg"
import ImageMaster from "@/shared/assets/images/image-master.png"
import { AppPages } from "@/shared/constants/routes.ts"

import s from "./styles.module.scss"

const WorkersList = () => {
	const navigate = useNavigate()
	return (
		<>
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
							<Button className={s.btn}>Подробности</Button>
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
							<Button className={s.btn}>Завершено</Button>
						</div>
					</div>
				</div>
				<Button
					className={s.addBtn}
					onClick={() => navigate(AppPages.AddWorkerPage)}
				>
					<IconPencil />
				</Button>
			</Box>
		</>
	)
}

export default WorkersList
