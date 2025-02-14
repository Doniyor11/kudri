import { Box, Button, Center, Grid, Image, Text } from "@mantine/core"
import { AxiosError } from "axios"
import cx from "clsx"
import { useEffect } from "react"
import { Case, Else, If, Switch, Then, When } from "react-if"
import { useNavigate } from "react-router-dom"

import { useGetMasterListQuery } from "@/pages/home/model/query.ts"

import { useCreateMasterStore } from "@/features/create-master/model"
import {
	useCreateMasterQuery,
	useCreateServiceQuery,
} from "@/features/create-master/model/query.ts"
import LeaveComment from "@/features/write-comment"
import { useCompleteDrawerStore } from "@/features/write-comment/model.ts"

import { ReactComponent as CakeIcon } from "@/shared/assets/images/cupcake_1f9c1 1.svg"
import { ReactComponent as ShavedIcon } from "@/shared/assets/images/shaved-ice_1f367 1.svg"
import { localEnv } from "@/shared/constants/env.ts"
import { AppPages } from "@/shared/constants/routes.ts"
import { socket } from "@/shared/libs/socket.ts"
import { getValueFromGivenObjectByKey } from "@/shared/libs/utils.ts"
import { useViewerStore } from "@/shared/stores/viewer"
import { useCheckCommentsExist } from "@/shared/stores/viewer/query.ts"
import { Loader } from "@/shared/ui/loader"

import s from "./styles.module.scss"

const tg = Telegram.WebApp

export const HomePage = () => {
	const navigate = useNavigate()
	const [userTgInfo] = useViewerStore((s) => [s.userTgInfo])
	const [formValues, serviceList, removeFieldFromStorage, removeService] =
		useCreateMasterStore((s) => [
			s.formValues,
			s.serviceList,
			s.removeFieldFromStorage,
			s.removeService,
		])
	const [isCommentDrawerOpen] = useCompleteDrawerStore((s) => [
		s.isCommentDrawerOpen,
	])
	useCheckCommentsExist(userTgInfo?.id)

	const { data, isLoading, isError, error } = useGetMasterListQuery(
		userTgInfo?.id,
	)
	const { mutate: createService } = useCreateServiceQuery({
		onSuccess: () => {},
	})

	const { mutate } = useCreateMasterQuery({
		onSuccess: () => {
			navigate(AppPages.RecordsPage)
			serviceList.forEach((item) => {
				createService(item, {
					onSuccess: () => {
						removeService(item.service_name)
					},
				})
			})
			removeFieldFromStorage(localEnv.CREATE_MASTER_FORM_VALUES)
		},
	})

	useEffect(() => {
		socket.onopen = () => {
			console.log("Соединение установлено")
		}
		socket.onmessage = (event) => {
			if (!event) return
			const data = JSON.parse(event?.data || "{}")

			if (data?.status === "PAID" && Object.keys(formValues).length) {
				mutate(formValues)
			}
		}
	}, [])

	const cardBodyText = (item: unknown) => {
		return `${getValueFromGivenObjectByKey(
			item,
			"specialization",
		)}, ${getValueFromGivenObjectByKey(item, "date_of_birthday")}`
	}

	return (
		<>
			<When condition={isLoading}>
				<Loader />
			</When>
			<If
				condition={
					error instanceof AxiosError && error?.response?.status === 500
				}
			>
				<Then>
					<div className={s.errorWrapper}>
						<Box m={"0 20px"} pos={"relative"} h={"100vh"}>
							<Box className={s.emptyContainer} m={"0 10%"}>
								<Center>
									<ShavedIcon />
								</Center>
								<Text className={s.emptyTitle}>Похоже мы не знакомы</Text>
								<Text className={s.emptyText}>
									Пройдите регистрацию в личных сообщениях с ботом
								</Text>
							</Box>
							<Button
								className={s.closeBottomBtn}
								onClick={() => {
									tg.close()
								}}
							>
								Хорошо
							</Button>
						</Box>
					</div>
				</Then>
				<Else>
					<Box className={cx(s.sectionWrapper, "container")}>
						<div className={s.content}>
							<Text component={"p"} className={s.label}>
								Мои записи
							</Text>
							<Switch>
								<Case condition={!isError && data?.length}>
									<Grid className={s.cards}>
										{data?.map((item, index) => (
											<Grid.Col span={6} className={s.card} key={index}>
												<Box>
													<Image
														src={item.photo_url}
														withPlaceholder
														alt={"ImageMaster"}
														radius={18}
														width={"100%"}
														height={196}
														fit={"cover"}
													/>
													<Text className={s.name} component={"p"}>
														{getValueFromGivenObjectByKey(item, "name")}{" "}
														{getValueFromGivenObjectByKey(
															item,
															"last_name",
															"",
														)}
														<span className={s.point} />
													</Text>
													<Text className={s.infoText} component={"p"}>
														{cardBodyText(item).length < 64
															? cardBodyText(item)
															: `${cardBodyText(item).slice(0, 64)}...`}
													</Text>
												</Box>

												<Button
													onClick={() => navigate(`/${item.id}`)}
													className={s.btn}
												>
													Подробности
												</Button>
											</Grid.Col>
										))}
									</Grid>
								</Case>
								<Case condition={!data?.length || isError}>
									<Box className={s.emptyContainer} m={"0 15%"}>
										<Center>
											<CakeIcon />
										</Center>
										<Text className={s.emptyTitle}>
											Похоже ваш список записей пуст
										</Text>
										<Text className={s.emptyText}>
											Подберите себе мастера для оказания услуг
										</Text>
									</Box>
								</Case>
							</Switch>
						</div>
						<Button
							className={s.bottomBtn}
							onClick={() => {
								navigate(AppPages.AddWorkerPage)
							}}
						>
							Стать мастером
						</Button>
					</Box>
					{isCommentDrawerOpen && <LeaveComment />}
				</Else>
			</If>
		</>
	)
}
