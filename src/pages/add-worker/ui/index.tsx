import {
	ActionIcon,
	Button,
	Center,
	Input,
	Select,
	Switch,
	Text,
} from "@mantine/core"
import { DateInput } from "@mantine/dates"
import cx from "clsx"
import { useNavigate } from "react-router-dom"

import { ReactComponent as IconArrow } from "@/shared/assets/images/icon-arrow-left-2.svg"
import { ReactComponent as IconPen } from "@/shared/assets/images/icon-pencil.svg"
import { AppPages } from "@/shared/constants/routes.ts"

import s from "./styles.module.scss"

export const AddWorker = () => {
	const navigate = useNavigate()
	return (
		<>
			<div className={cx(s.sectionWrapper, "container")}>
				<Center mb={20}>
					<div className={s.imageWrapper}>
						<Text component={"p"}>Выберите фотографию</Text>
						<ActionIcon className={s.editBtn}>
							<IconPen />
						</ActionIcon>
					</div>
				</Center>
				<Input.Wrapper label={"Имя"} className={s.inputWrapper}>
					<Input placeholder={"Имя"} />
				</Input.Wrapper>
				<Input.Wrapper label={"Фамилия"} className={s.inputWrapper}>
					<Input placeholder={"Фамилия"} />
				</Input.Wrapper>
				<Input.Wrapper label={"Отчество"} className={s.inputWrapper}>
					<Input placeholder={"Отчество"} />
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
					/>
				</Input.Wrapper>
				<Input.Wrapper label={"Стаж"} className={s.inputWrapper}>
					<Select data={["1 лет", "2 лет"]} placeholder={"Выберите стаж:"} />
				</Input.Wrapper>
				<Input.Wrapper label={"Город"} className={s.inputWrapper}>
					<Select data={["Tashkent"]} placeholder={"Выберите город:"} />
				</Input.Wrapper>
				<Input.Wrapper label={"Адрес"} className={s.inputWrapper}>
					<Input placeholder={"Адрес"} />
				</Input.Wrapper>

				<div className={s.services}>
					<Text className={s.label}>Услуги</Text>
					<div className={s.item}>
						<Text component={"p"}>Депиляция лица</Text>
						<Switch className={s.switch} size={"md"} />
					</div>
					<div className={s.item}>
						<Text component={"p"}>Депиляция ног</Text>
						<Switch className={s.switch} size={"md"} />
					</div>
					<div className={s.item}>
						<Text component={"p"}>Депиляция лица</Text>
						<Switch className={s.switch} size={"md"} />
					</div>
					<div className={s.item}>
						<Text component={"p"}>Депиляция подмышек</Text>
						<Switch className={s.switch} size={"md"} />
					</div>
					<div className={s.item}>
						<Text component={"p"}>Депиляция бикини</Text>
						<Switch className={s.switch} size={"md"} />
					</div>
					<div className={s.item}>
						<Text component={"p"}>Добавить услугу</Text>
						<IconArrow />
					</div>
				</div>

				<Button
					className={s.btn}
					onClick={() => {
						navigate(AppPages.RootPage)
					}}
				>
					Оплатить подписку
				</Button>
			</div>
		</>
	)
}
