import { Box, Button, Center, Grid, Image, Text } from "@mantine/core"
import cx from "clsx"
import { useEffect } from "react"
import { Case, Switch, When } from "react-if"
import { useNavigate } from "react-router-dom"

import { useGetMasterListQuery } from "@/pages/home/model/query.ts"

import { useCreateMasterStore } from "@/features/create-master/model"
import {
	useCreateMasterQuery,
	useCreateServiceQuery,
} from "@/features/create-master/model/query.ts"

import { localEnv } from "@/shared/constants/env.ts"
import { AppPages } from "@/shared/constants/routes.ts"
import { socket } from "@/shared/libs/socket.ts"
import { getValueFromGivenObjectByKey } from "@/shared/libs/utils.ts"
import { useViewerStore } from "@/shared/stores/viewer"
import { Loader } from "@/shared/ui/loader"

import s from "./styles.module.scss"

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

	const { data, isLoading, isError } = useGetMasterListQuery(userTgInfo?.id)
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
			const data = JSON.parse(event.data || "{}")

			if (data?.status === "PAID" && Object.keys(formValues).length) {
				mutate(formValues)
			}
		}
	}, [])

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
												{getValueFromGivenObjectByKey(item, "last_name", "")}
												<span className={s.point} />
											</Text>
											<Text className={s.infoText} component={"p"}>
												{getValueFromGivenObjectByKey(item, "specialization")},{" "}
												{getValueFromGivenObjectByKey(item, "date_of_birthday")}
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
								{/*<div className={cx(s.card, s.disabled)}>*/}
								{/*	<Image*/}
								{/*		src={ImageMaster}*/}
								{/*		alt={"ImageMaster"}*/}
								{/*		className={s.image}*/}
								{/*		radius={18}*/}
								{/*		width={"100%"}*/}
								{/*		height={196}*/}
								{/*		fit={"cover"}*/}
								{/*	/>*/}
								{/*	<Text className={s.name} component={"p"}>*/}
								{/*		Наталья Вишнева*/}
								{/*	</Text>*/}
								{/*	<Text className={s.infoText} component={"p"}>*/}
								{/*		Депиляция ног, <br /> подмышек 18 августа, 12:00*/}
								{/*	</Text>*/}
								{/*	<Button className={s.btn}>Подробности</Button>*/}
								{/*</div>*/}
							</Grid>
						</Case>
						<Case condition={isError}>
							<Center>
								<Text>Ошибка</Text>
							</Center>
						</Case>
						<Case condition={!data?.length}>
							<Center>
								<Text>Нет данных</Text>
							</Center>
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
		</>
	)
}
