import {
	ActionIcon,
	Box,
	Button,
	Collapse,
	Flex,
	Input,
	NumberInput,
	Switch,
	Text,
} from "@mantine/core"
import { useForm } from "@mantine/form"
import cx from "clsx"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

import { useScheduleAppointmentStore } from "@/pages/schedule-appointment/model"

import {
	useCreateServiceQuery,
	useDeleteServiceQuery,
} from "@/features/create-master/model/query.ts"
import { IServiceCreate } from "@/features/create-master/model/types.ts"

import { ReactComponent as IconArrow } from "@/shared/assets/images/icon-arrow-left-2.svg"
import { ReactComponent as IconTrash } from "@/shared/assets/images/icon-trash.svg"
import { AppPages } from "@/shared/constants/routes.ts"
import { getValueFromGivenObjectByKey } from "@/shared/libs/utils.ts"
import { useViewerStore } from "@/shared/stores/viewer"
import {
	useMasterCurrency,
	useServiceList,
} from "@/shared/stores/viewer/query.ts"

import { FormValues, initialValues } from "../model/types.ts"
import s from "./styles.module.scss"

const validationStr = (value: string) =>
	value?.toString()?.length ? null : "Это поле обязательное"

export const ScheduleAppointment = () => {
	const navigate = useNavigate()
	const [addService, setAddService] = useState(false)
	const [serviceId, setServiceId] = useState<number | string>("")
	const [servicesValues, setServicesValues] = useState<{
		service_name: string
		price: "" | number
		time: "" | number
	}>({
		price: "",
		time: "",
		service_name: "",
	})

	const [userTgInfo] = useViewerStore((s) => [s.userTgInfo])
	const [setFirstStepValues] = useScheduleAppointmentStore((s) => [
		s.setFirstStepValues,
	])

	const { data: serviceList } = useServiceList()
	const { data: currency } = useMasterCurrency(userTgInfo?.id)

	const { mutate: createServiceMutate, isLoading: isLoadingCreateService } =
		useCreateServiceQuery({
			onSuccess: () => {
				setServicesValues({
					price: "",
					service_name: "",
					time: "",
				})
			},
		})
	const { mutate: deleteServiceMutate, isLoading: isLoadingDeleteService } =
		useDeleteServiceQuery()

	const form = useForm<FormValues>({
		initialValues,

		validate: {
			phone_number: validationStr,
			name: validationStr,
			last_name: validationStr,
			service_id: (value) => {
				if (value === null) {
					return "Выберите услугу"
				}
				return null
			},
		},
	})

	const handleSubmit = (values: FormValues) => {
		setFirstStepValues(values)
		navigate(AppPages.SelectDateForNewRecordPage)
	}

	return (
		<>
			<form
				onSubmit={form.onSubmit(handleSubmit)}
				className={cx(s.sectionWrapper, "container")}
			>
				<Input.Wrapper
					label={"Имя"}
					className={s.inputWrapper}
					error={form.errors.name}
				>
					<Input placeholder={"Имя"} {...form.getInputProps("name")} />
				</Input.Wrapper>
				<Input.Wrapper
					label={"Фамилия"}
					className={s.inputWrapper}
					error={form.errors.last_name}
				>
					<Input placeholder={"Фамилия"} {...form.getInputProps("last_name")} />
				</Input.Wrapper>

				<Input.Wrapper
					label={"Номер телефона"}
					className={s.inputWrapper}
					error={form.errors.phone_number}
				>
					<Input
						placeholder={"Номер телефона"}
						{...form.getInputProps("phone_number")}
					/>
				</Input.Wrapper>

				<div className={s.services}>
					<Text className={s.label}>Услуги</Text>
					{form.errors.service_id && (
						<Text color={"red"}>{form.errors.service_id}</Text>
					)}

					{serviceList?.length &&
						serviceList?.map((item, index) => (
							<Box key={index}>
								<div className={s.item}>
									<Text component={"p"}>
										{getValueFromGivenObjectByKey(item, "service_name")}
									</Text>
									<Flex align={"center"} gap={3}>
										<IconArrow
											onClick={() => {
												setServiceId(serviceId === item.id ? "" : item.id)
											}}
											className={cx(s.iconArrow, {
												[s.active]: serviceId === item.id,
											})}
										/>
										<Switch
											className={s.switch}
											size={"md"}
											checked={form.values.service_id === item.id}
											onChange={() => {
												form.setFieldValue(
													"service_id",
													form.values.service_id === item.id ? null : item.id,
												)
											}}
										/>
										<ActionIcon
											loading={isLoadingDeleteService}
											variant={"transparent"}
											className={s.deleteBtn}
											onClick={() => {
												if (!item.id) return
												deleteServiceMutate(item.id)
											}}
										>
											<IconTrash />
										</ActionIcon>
									</Flex>
								</div>
								<Collapse in={serviceId === item.id}>
									<Flex gap={8} w={"100%"}>
										<Input
											disabled
											mt={8}
											placeholder={"Время выполнения (в минутах)"}
											className={s.input}
											w={"100%"}
											value={`${item.time} минут`}
										/>
										<Input
											disabled
											mt={8}
											placeholder={"Время выполнения (в минутах)"}
											className={s.input}
											w={"100%"}
											value={`${item.price} ${currency || ""}`}
										/>
									</Flex>
								</Collapse>
							</Box>
						))}
					<Box
						mb={8}
						onClick={() => setAddService(!addService)}
						className={cx(s.addBtn, { [s.active]: addService })}
					>
						<Text component={"p"}>Добавить услугу</Text>
						<IconArrow />
					</Box>
					<Collapse in={addService}>
						<div className={s.addService}>
							<Input
								placeholder={"Название услуги"}
								className={s.input}
								value={servicesValues.service_name}
								onChange={(e) =>
									setServicesValues({
										...servicesValues,
										service_name: e.target.value,
									})
								}
							/>
							<NumberInput
								hideControls
								mt={8}
								placeholder={"Время выполнения (в минутах)"}
								className={s.input}
								w={"100%"}
								value={servicesValues.time}
								onChange={(value) =>
									setServicesValues({
										...servicesValues,
										time: value,
									})
								}
							/>
							<Flex gap={8} mt={8} w={"100%"}>
								<NumberInput
									hideControls
									placeholder={"Цена"}
									className={s.input}
									w={"70%"}
									value={servicesValues.price}
									onChange={(value) =>
										setServicesValues({
											...servicesValues,
											price: value,
										})
									}
								/>
								<Button
									w={"30%"}
									className={s.formAddBtn}
									loading={isLoadingCreateService}
									disabled={
										!servicesValues.service_name ||
										!servicesValues.price ||
										!userTgInfo?.id
									}
									onClick={() => {
										if (!userTgInfo?.id) return
										const payload: IServiceCreate = {
											service_name: servicesValues.service_name,
											price: Number(servicesValues.price),
											time: Number(servicesValues.time),
											tg_id: userTgInfo?.id,
										}
										createServiceMutate(payload)
									}}
								>
									Добавить
								</Button>
							</Flex>
						</div>
					</Collapse>
				</div>

				<Button className={s.btn} type={"submit"}>
					Выбрать дату
				</Button>
			</form>
		</>
	)
}
