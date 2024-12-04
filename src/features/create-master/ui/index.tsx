import {
	ActionIcon, Box,
	Button,
	Center, Collapse,
	FileInput, Flex,
	Image,
	Input,
	Select,
	Text
} from "@mantine/core"
import { DateInput } from "@mantine/dates"
import { useForm } from "@mantine/form"
import { useRef, useState } from "react"
import { When } from "react-if"
import { useNavigate } from "react-router-dom"

import s from "@/pages/add-worker/ui/styles.module.scss"

import { useCreateMasterQuery } from "@/features/create-master/model/query.ts"
import {
	FormValues,
	initialValues
} from "@/features/create-master/model/types.ts"

import { ReactComponent as IconArrow } from "@/shared/assets/images/icon-arrow-left-2.svg"
import { ReactComponent as IconPen } from "@/shared/assets/images/icon-pencil.svg"
import { ReactComponent as IconTresh } from "@/shared/assets/images/icon-trash.svg"
import { AppPages } from "@/shared/constants/routes.ts"
import { getValueFromGivenObjectByKey } from "@/shared/libs/utils.ts"
import { useViewerStore } from "@/shared/stores/viewer"
import { useServiceList } from "@/shared/stores/viewer/query.ts"
import cx from "clsx"

const validationStr = (value: string) =>
	value.toString().length ? null : "Это поле обязательное"

export const CreateMaster = () => {
	const navigate = useNavigate()
	const photoRef = useRef<any>(null)
	const [addService, setAddService] = useState(false)
	const [userTgInfo] = useViewerStore((s) => [s.userTgInfo])

	const { mutate } = useCreateMasterQuery({
		onSuccess: () => {
			navigate(AppPages.RecordsPage)
		}
	})

	const { data } = useServiceList()

	const form = useForm<FormValues>({
		initialValues,

		validate: {
			work_experience: validationStr,
			specialization: validationStr,
			date_of_birthday: validationStr,
			city: validationStr,
			name: validationStr,
			last_name: validationStr
		}
	})

	function handleSubmit(values: FormValues) {
		if (!userTgInfo) return
		mutate({ ...values, user_id: userTgInfo.id! })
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
								form.getInputProps("photo").value &&
								(window.URL || window.webkitURL).createObjectURL(
									form.getInputProps("photo").value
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
						calendarHeaderLevel: s.calendarHeaderLevel
					}}
					{...form.getInputProps("date_of_birthday")}
				/>
			</Input.Wrapper>
			<Input.Wrapper label={"Стаж"} className={s.inputWrapper}>
				<Select
					data={Array.from({ length: 10 }, (_, i) => ({
						value: `${i + 1}`,
						label: `${i + 1} год`
					}))}
					placeholder={"Выберите стаж:"}
					{...form.getInputProps("work_experience")}
				/>
			</Input.Wrapper>
			<Input.Wrapper
				label={"Город"}
				className={s.inputWrapper}
				error={form.errors.city}
			>
				<Input placeholder={"Город"} {...form.getInputProps("city")} />
			</Input.Wrapper>

			<Input.Wrapper label={"Адрес"} className={s.inputWrapper}>
				<Input placeholder={"Адрес"} {...form.getInputProps("address")} />
			</Input.Wrapper>

			<div className={s.services}>
				{/*<Text className={s.label}>Услуги</Text>*/}
				<Input.Wrapper
					label={"Услугу"}
					className={s.inputWrapper}
					error={form.errors.specialization}
				>
					<Input
						placeholder={"Услугу"}
						{...form.getInputProps("specialization")}
					/>
				</Input.Wrapper>

				{data?.map((item, index) => (
					<div className={s.item} key={index}>
						<Text component={"p"}>
							{getValueFromGivenObjectByKey(item, "service_name")}
						</Text>
						<ActionIcon variant={"transparent"} className={s.deleteBtn}>
							<IconTresh />
						</ActionIcon>
					</div>
				))}

				<div className={s.item}>
					<Text component={"p"}>Депиляция ног</Text>
					<ActionIcon variant={"transparent"} className={s.deleteBtn}>
						<IconTresh />
					</ActionIcon>
				</div>

				<Box mb={8} onClick={() => setAddService(!addService)}
					 className={cx(s.addBtn, { [s.active]: addService })}
				>
					<Text component={"p"}>Добавить услугу</Text>
					<IconArrow />
				</Box>

				<Collapse in={addService}>
					<form className={s.addService}>
						<Input placeholder={"Название услуги"} className={s.input} />
						<Flex gap={8} mt={8} w={"100%"}>
							<Input placeholder={"Цена"} className={s.input} w={"70%"} />
							<Button w={"30%"} className={s.formAddBtn}>
								Добавлять
							</Button>
						</Flex>
					</form>
				</Collapse>
			</div>

			<Button className={s.btn} type={"submit"}>
				Оплатить подписку
			</Button>
		</form>
	)
}
