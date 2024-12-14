import { Box, Button, Flex, Text } from "@mantine/core"
import cx from "clsx"
import { useNavigate } from "react-router-dom"

import {
	// useAcceptOrderQuery,
	// useDeclineOrderQuery,
	useGetMasterOrdersQuery,
} from "@/pages/records/model/query.ts"

import { useAddNoteStore } from "@/features/add-note/model"
import { AddNote } from "@/features/add-note/ui"
import { useCompleteDrawerStore } from "@/features/complete-drawer/model"
import { CompleteDrawer } from "@/features/complete-drawer/ui"

import { ReactComponent as IconPen } from "@/shared/assets/images/icon-pencil.svg"
import { AppPages } from "@/shared/constants/routes.ts"
import { getValueFromGivenObjectByKey } from "@/shared/libs/utils.ts"
import { useViewerStore } from "@/shared/stores/viewer"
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
	const [webAppUser, userTgInfo] = useViewerStore((s) => [
		s.webAppUser,
		s.userTgInfo,
	])

	const { data } = useGetMasterOrdersQuery(webAppUser?.master_id)
	// const { mutate: acceptOrderMutate, isLoading: isAcceptOrderLoading } =
	// 	useAcceptOrderQuery()
	// const { mutate: declineOrderMutate, isLoading: isDeclineOrderLoading } =
	// 	useDeclineOrderQuery()

	return (
		<>
			<div className={cx(s.sectionWrapper, "container")}>
				<div className={s.cards}>
					{/*<div className={s.card}>*/}
					{/*	<Text className={s.label}>Заявки</Text>*/}
					{/*	{data*/}
					{/*		?.filter((i) => i.status === "Active")*/}
					{/*		.map((i, idx) => (*/}
					{/*			<div key={idx}>*/}
					{/*				<InfoCard*/}
					{/*					day={i.date}*/}
					{/*					start_time={i.start_time}*/}
					{/*					name={getValueFromGivenObjectByKey(i, "user_name")}*/}
					{/*					price={`${getValueFromGivenObjectByKey(i, "price")}р`}*/}
					{/*					services={getValueFromGivenObjectByKey(i, "service_name")}*/}
					{/*					image={i.image}*/}
					{/*					tgId={i.tg_id}*/}
					{/*				/>*/}
					{/*				<Flex gap={14} mt={10}>*/}
					{/*					<Button*/}
					{/*						className={cx(s.cardBtn, s.acceptBtn)}*/}
					{/*						disabled={isAcceptOrderLoading}*/}
					{/*						onClick={() => {*/}
					{/*							acceptOrderMutate(i.order_id)*/}
					{/*						}}*/}
					{/*					>*/}
					{/*						Принять*/}
					{/*					</Button>*/}
					{/*					<Button*/}
					{/*						className={cx(s.cardBtn, s.cancelBtn)}*/}
					{/*						disabled={isDeclineOrderLoading}*/}
					{/*						onClick={() => {*/}
					{/*							declineOrderMutate(i.order_id)*/}
					{/*						}}*/}
					{/*					>*/}
					{/*						Отменить*/}
					{/*					</Button>*/}
					{/*				</Flex>*/}
					{/*			</div>*/}
					{/*		))}*/}
					{/*</div>*/}
					<div className={s.card}>
						<Text className={s.label}>Активные записи</Text>
						{data
							?.filter((i) => i.status !== "Completed")
							.map((i, idx) => (
								<div key={idx}>
									<InfoCard
										day={i.date}
										start_time={i.start_time}
										name={getValueFromGivenObjectByKey(i, "user_name")}
										price={getValueFromGivenObjectByKey(i, "price")}
										services={getValueFromGivenObjectByKey(i, "service_name")}
										image={i.image}
										tgId={i.tg_id || userTgInfo?.id}
									/>
									<Flex gap={14} mt={10}>
										<Button
											className={cx(s.cardBtn, s.acceptBtn)}
											onClick={() => setCompleteDrawer(true, i.order_id)}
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
					<div className={s.card}>
						<Text className={s.label}>История</Text>
						{data
							?.filter((i) => i.status === "Completed")
							.map((i, idx) => (
								<div key={idx}>
									<InfoCard
										day={i.date}
										start_time={i.start_time}
										name={getValueFromGivenObjectByKey(i, "user_name")}
										price={getValueFromGivenObjectByKey(i, "price")}
										services={getValueFromGivenObjectByKey(i, "service_name")}
										image={i.image}
										tgId={i.tg_id || userTgInfo?.id}
									/>
									<Flex gap={14} mt={10}>
										<Button
											className={cx(s.cardBtn, s.acceptBtn)}
											onClick={() => setCompleteDrawer(true, i.order_id)}
											disabled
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
							// onClick={() => navigate(AppPages.RootPage)} // user pagega otish uchun
							onClick={() => navigate(AppPages.AddRecordPage)}
						>
							Назначить запись
						</Button>
						<Button
							className={cx(s.btnFilled, s.pen)}
							onClick={() => navigate(AppPages.EditWorkerPage)}
						>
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
