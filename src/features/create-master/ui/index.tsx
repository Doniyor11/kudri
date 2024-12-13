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
import { useCreateInvoiceQuery } from "@/pages/home/model/query.ts"

import { ReactComponent as IconArrow } from "@/shared/assets/images/icon-arrow-left-2.svg"
import { ReactComponent as IconPen } from "@/shared/assets/images/icon-pencil.svg"
import { ReactComponent as IconTrash } from "@/shared/assets/images/icon-trash.svg"
import { AppPages } from "@/shared/constants/routes.ts"
import { getValueFromGivenObjectByKey } from "@/shared/libs/utils.ts"
import { useViewerStore } from "@/shared/stores/viewer"
import { useMasterCurrency } from "@/shared/stores/viewer/query.ts"

import { experience, useCreateMasterStore, validationStr } from "../model"
import { FormValues, initialValues, IServiceCreate } from "../model/types.ts"

const initialServiceValues: IServiceCreate = {
	price: "",
	time: "",
	service_name: "",
	tg_id: "",
}

export const CreateMaster = () => {
	const navigate = useNavigate()
	const photoRef = useRef<any>(null)
	const [addService, setAddService] = useState(false)
	const [serviceName, setServiceName] = useState<number | string>("")
	const [servicesValues, setServicesValues] = useState(initialServiceValues)

	const [userTgInfo] = useViewerStore((s) => [s.userTgInfo])
	const [
		formValues,
		serviceList,
		setFormValues,
		setServiceList,
		removeService,
	] = useCreateMasterStore((s) => [
		s.formValues,
		s.serviceList,
		s.setFormValues,
		s.setServiceList,
		s.removeService,
	])

	const { data: currency } = useMasterCurrency(userTgInfo?.id)
	const { mutate: createInvoice, isLoading: createInvoiceLoading } =
		useCreateInvoiceQuery({
			onSuccess: () => {
				navigate(AppPages.RootPage)
			},
		})

	// const { mutate } = useCreateMasterQuery({
	// 	onSuccess: () => {
	// 		if (webAppUser?.master_id) {
	// 			navigate(-1)
	// 		} else {
	// 			if (!userTgInfo?.id || webAppUser?.master_id) return
	// 			createInvoice(userTgInfo?.id)
	// 		}
	// 	},
	// })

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
		if (!Object.keys(formValues).length) return
		form.setValues(formValues)
	}, [formValues])

	function handleSubmit(values: FormValues) {
		if (!userTgInfo) return
		const payload = { ...values, user_id: userTgInfo.id }
		setFormValues(payload)
		createInvoice(userTgInfo.id!)
	}

	return (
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
										setServiceName(
											serviceName === item.service_name
												? ""
												: item.service_name,
										)
									}}
									className={cx(s.iconArrow, {
										[s.active]: serviceName === item.service_name,
									})}
								/>
								<ActionIcon
									variant={"transparent"}
									className={s.deleteBtn}
									onClick={() => {
										removeService(item.service_name)
									}}
								>
									<IconTrash />
								</ActionIcon>
							</Flex>
						</div>
						<Collapse in={serviceName === item.service_name}>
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
								disabled={
									!servicesValues.service_name ||
									!servicesValues.price ||
									!servicesValues.time ||
									!userTgInfo?.id ||
									serviceList?.some(
										(item) => item.service_name === servicesValues.service_name,
									)
								}
								onClick={() => {
									if (!userTgInfo?.id) return
									setServiceList({
										service_name: servicesValues.service_name,
										price: Number(servicesValues.price),
										time: Number(servicesValues.time),
										tg_id: userTgInfo?.id,
									})
									setServicesValues(initialServiceValues)
								}}
							>
								Добавить
							</Button>
						</Flex>
					</div>
				</Collapse>
			</div>

			<Button className={s.btn} type={"submit"} loading={createInvoiceLoading}>
				Оплатить подписку
			</Button>
		</form>
	)
}
