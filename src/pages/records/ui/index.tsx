import { Box, Button, Flex, Text } from "@mantine/core"
import cx from "clsx"
import dayjs from "dayjs"
import { useNavigate } from "react-router-dom"

import { useGetMasterOrdersQuery } from "@/pages/records/model/query.ts"

import { useAddNoteStore } from "@/features/add-note/model"
import { AddNote } from "@/features/add-note/ui"
import { useCompleteDrawerStore } from "@/features/complete-drawer/model"
import { CompleteDrawer } from "@/features/complete-drawer/ui"

import { ReactComponent as IconPen } from "@/shared/assets/images/icon-pencil.svg"
import ImageCat from "@/shared/assets/images/image-cat.png"
import { AppPages } from "@/shared/constants/routes.ts"
import { getValueFromGivenObjectByKey } from "@/shared/libs/utils.ts"
// import { useViewerStore } from "@/shared/stores/viewer"
import { InfoCard } from "@/shared/ui/info-card"

import s from "./styles.module.scss"

export const Records = () => {
	const navigate = useNavigate()
	const [setCompleteDrawer] = useCompleteDrawerStore((s) => [
		s.setCompleteDrawer,
	])
	const [setAddNote, setOrderInfo] = useAddNoteStore((s) => [
		s.setAddNote,
		s.setOrderInfo,
	])
	// const [webAppUser] = useViewerStore((s) => [s.webAppUser])

	const { data } = useGetMasterOrdersQuery(6)

	return (
		<>
			<div className={cx(s.sectionWrapper, "container")}>
				<div className={s.cards}>
					<div className={s.card}>
						<Text className={s.label}>Заявки</Text>
						<InfoCard
							date={"15.10, 13:00"}
							name={"Анастасия Ваенга"}
							price={"2000р"}
							services={"депиляция ног, подмышек"}
							image={ImageCat}
							tgLink={"#"}
						/>
						<Flex gap={14} mt={10}>
							<Button className={cx(s.cardBtn, s.acceptBtn)}>Принять</Button>
							<Button className={cx(s.cardBtn, s.cancelBtn)}>Отменить</Button>
							{/*<Button className={cx(s.cardBtn,s.addBtn)}>*/}
							{/*    Добавить заметку*/}
							{/*</Button>*/}
						</Flex>
					</div>
					<div className={s.card}>
						<Text className={s.label}>Активные записи</Text>
						<InfoCard
							date={"15.10, 12:00"}
							name={"Лолита Дмитриевна"}
							price={"1400р"}
							services={"депиляция ног"}
							image={ImageCat}
							tgLink={"#"}
						/>
						<Flex gap={14} mt={10}>
							<Button
								className={cx(s.cardBtn, s.acceptBtn)}
								onClick={() => setCompleteDrawer(true)}
							>
								Завершить
							</Button>

							<Button
								className={cx(s.cardBtn, s.addBtn)}
								onClick={() => setAddNote(true)}
							>
								Добавить заметку
							</Button>
						</Flex>
					</div>
					<div className={s.card}>
						<Text className={s.label}>История</Text>
						{data
							?.filter((i) => i.status === "Completed")
							.map((i, idx) => (
								<div key={idx}>
									<InfoCard
										date={`${i.date ? dayjs(i.date).format("DD-MM") : ""}, ${
											i.start_time
												? `${i.start_time.split(":")[0]}:${
														i.start_time.split(":")[1]
												  }`
												: ""
										}, ${
											i.end_time
												? `${i.end_time.split(":")[0]}:${
														i.end_time.split(":")[1]
												  }`
												: ""
										}`}
										name={getValueFromGivenObjectByKey(i, "user_name")}
										price={`${getValueFromGivenObjectByKey(i, "price")}р`}
										services={getValueFromGivenObjectByKey(i, "service_name")}
										image={i.image}
										tgLink={"#"}
									/>
									<Flex gap={14} mt={10}>
										<Button
											className={cx(s.cardBtn, s.acceptBtn)}
											onClick={() => setCompleteDrawer(true)}
										>
											Завершить
										</Button>

										<Button
											className={cx(s.cardBtn, s.addBtn)}
											onClick={() => {
												setOrderInfo(i)
												setAddNote(true)
											}}
										>
											Добавить заметку
										</Button>
									</Flex>
								</div>
							))}
					</div>
				</div>
				<Box mt={12}>
					<Flex gap={20}>
						<Button
							className={s.btnFilled}
							onClick={() => navigate(AppPages.RootPage)}
						>
							Назначить запись
						</Button>
						<Button className={cx(s.btnFilled, s.pen)}>
							<IconPen />
						</Button>
					</Flex>
					<Button
						mt={10}
						className={s.btnFilled}
						onClick={() => navigate(AppPages.InviteClientPage)}
					>
						Пригласить клиента
					</Button>
				</Box>
			</div>
			<AddNote />
			<CompleteDrawer />
		</>
	)
}
