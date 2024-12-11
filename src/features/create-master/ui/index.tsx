import {
	ActionIcon,
	Box,
	Button,
	Center,
	Collapse,
	FileInput,
	Flex,
	Image,
	Input,
	Modal,
	NumberInput,
	Select,
	Text,
} from "@mantine/core"
import { DateInput } from "@mantine/dates"
import { useForm } from "@mantine/form"
import cx from "clsx"
import { useEffect, useRef, useState } from "react"
import { When } from "react-if"
import { useNavigate } from "react-router-dom"

import s from "@/pages/add-worker/ui/styles.module.scss"
import { useGetMasterDetailQuery } from "@/pages/master-info/model/query.ts"

import { useCreateMasterStore } from "@/features/create-master/model"
import {
	useCreateMasterQuery,
	useCreateServiceQuery,
	useDeleteServiceQuery,
} from "@/features/create-master/model/query.ts"
import {
	FormValues,
	initialValues,
} from "@/features/create-master/model/types.ts"

import { ReactComponent as IconArrow } from "@/shared/assets/images/icon-arrow-left-2.svg"
import { ReactComponent as IconPen } from "@/shared/assets/images/icon-pencil.svg"
import { ReactComponent as IconTrash } from "@/shared/assets/images/icon-trash.svg"
import { AppPages } from "@/shared/constants/routes.ts"
import { getValueFromGivenObjectByKey } from "@/shared/libs/utils.ts"
import { useViewerStore } from "@/shared/stores/viewer"
import {
	useMasterCurrency,
	useServiceList,
} from "@/shared/stores/viewer/query.ts"

const validationStr = (value: string) =>
	value?.toString()?.length ? null : "Это поле обязательное"

const experience = [
	{ value: "1", label: "1 год" },
	{ value: "2", label: "2 года" },
	{ value: "3", label: "3 года" },
	{ value: "4", label: "4 года" },
	{ value: "5", label: "5 лет" },
	{ value: "6", label: "6 лет" },
	{ value: "7", label: "7 лет" },
	{ value: "8", label: "8 лет" },
	{ value: "9", label: "9 лет" },
	{ value: "10", label: "10 лет" },
]

const tg = Telegram.WebApp

export const CreateMaster = () => {
	const navigate = useNavigate()
	const photoRef = useRef<any>(null)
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
	const [userTgInfo, webAppUser] = useViewerStore((s) => [
		s.userTgInfo,
		s.webAppUser,
	])

	const [setIsModalOpen, isModalOpen, paymentLink] = useCreateMasterStore(
		(s) => [s.setIsModalOpen, s.isModalOpen, s.paymentLink],
	)

	const { data } = useGetMasterDetailQuery({
		master_id: webAppUser?.master_id,
		tg_id: userTgInfo?.id,
	})

	const { mutate } = useCreateMasterQuery({
		onSuccess: () => {
			navigate(AppPages.RecordsPage)
		},
	})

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

	const { data: serviceList } = useServiceList()
	const { data: currency } = useMasterCurrency(userTgInfo?.id)

	const form = useForm<FormValues>({
		initialValues,

		validate: {
			work_experience: validationStr,
			specialization: validationStr,
			date_of_birthday: validationStr,
			name: validationStr,
			last_name: validationStr,
		},
	})

	useEffect(() => {
		if (!data) return
		form.setValues({
			work_experience: data.work_experience
				? data?.work_experience?.toString()
				: "",
			specialization: data.specialization || "",
			date_of_birthday: data.date_of_birthday
				? new Date(data.date_of_birthday)
				: (undefined as any),
			address: data.address || "",
			name: data.name ? data.name.split(" ")[0] : "",
			last_name: data.name ? data.name.split(" ")[1] : "",
			photo: data.image || "",
		})
	}, [data])

	function handleSubmit(values: FormValues) {
		if (!userTgInfo) return
		const payload = webAppUser?.master_id
			? {
					...values,
					master_id: webAppUser.master_id!,
					photo: typeof values.photo === "string" ? "" : values.photo,
			  }
			: { ...values, user_id: userTgInfo.id! }
		mutate(payload)
	}

	return (
		<div>
			<form onSubmit={form.onSubmit(handleSubmit)}>
				<Center mb={20}>
					<label htmlFor={"photo"}>
						<div className={s.imageWrapper}>
							<When condition={!form.getInputProps("photo").value}>
								<Text component={"p"}>Выберите фотографию</Text>
							</When>
							<ActionIcon
								className={s.editBtn}
								onClick={() => {
									photoRef.current.click()
								}}
							>
								<IconPen />
							</ActionIcon>
							<Image
								display={form.getInputProps("photo").value ? "block" : "none"}
								width={132}
								height={132}
								radius={100}
								withPlaceholder
								src={
									typeof form.getInputProps("photo").value === "string"
										? form.getInputProps("photo").value
										: form.getInputProps("photo").value &&
										  (window.URL || window.webkitURL).createObjectURL(
												form.getInputProps("photo").value,
										  )
								}
							/>
							<FileInput
								display={"none"}
								ref={photoRef}
								id={"photo"}
								{...form.getInputProps("photo")}
							/>
						</div>
					</label>
				</Center>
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
				<Input.Wrapper label={"Год рождения"} className={s.inputWrapper}>
					<DateInput
						valueFormat="DD/MM/YYYY"
						placeholder="Год рождения"
						classNames={{
							day: s.calendarDay,
							weekday: s.calendarWeekday,
							calendarHeader: s.calendarHeader,
							calendarHeaderLevel: s.calendarHeaderLevel,
						}}
						{...form.getInputProps("date_of_birthday")}
					/>
				</Input.Wrapper>
				<Input.Wrapper label={"Стаж"} className={s.inputWrapper}>
					<Select
						data={experience}
						placeholder={"Выберите стаж:"}
						{...form.getInputProps("work_experience")}
					/>
				</Input.Wrapper>

				<Input.Wrapper label={"Адрес"} className={s.inputWrapper}>
					<Input placeholder={"Адрес"} {...form.getInputProps("address")} />
				</Input.Wrapper>

				<Input.Wrapper
					label={"Специализация"}
					className={s.inputWrapper}
					error={form.errors.specialization}
				>
					<Input
						placeholder={"Специализация"}
						{...form.getInputProps("specialization")}
					/>
				</Input.Wrapper>

				<div className={s.services}>
					<Text className={s.label}>Услуги</Text>

					{serviceList?.map((item, index) => (
						<Box key={index}>
							<div className={s.item}>
								<Text component={"p"}>
									{getValueFromGivenObjectByKey(item, "service_name")}
								</Text>
								<Flex align={"center"} gap={15}>
									<IconArrow
										onClick={() => {
											setServiceId(serviceId === item.id ? "" : item.id)
										}}
										className={cx(s.iconArrow, {
											[s.active]: serviceId === item.id,
										})}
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
										value={`${item.price} ${currency}`}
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
										!servicesValues.time ||
										!userTgInfo?.id
									}
									onClick={() => {
										if (!userTgInfo?.id) return
										createServiceMutate({
											service_name: servicesValues.service_name,
											price: Number(servicesValues.price),
											time: Number(servicesValues.time),
											tg_id: userTgInfo?.id,
										})
									}}
								>
									Добавить
								</Button>
							</Flex>
						</div>
					</Collapse>
				</div>

				<Button className={s.btn} type={"submit"}>
					{webAppUser?.master_id ? "Обновить данные" : "Оплатить подписку"}
				</Button>
			</form>
			<Modal
				opened={isModalOpen}
				onClose={() => {
					setIsModalOpen(false, "")
				}}
			>
				<div className={cx(s.sectionWrapperModal, "container")}>
					<div className={s.content}>
						<Text
							className={s.link}
							onClick={() => {
								tg.openLink(paymentLink)
							}}
						>
							{paymentLink}
						</Text>
					</div>
					<Button
						className={s.btnFilled}
						onClick={() => {
							setIsModalOpen(false, "")
						}}
					>
						Назад
					</Button>
				</div>
			</Modal>
		</div>
	)
}
