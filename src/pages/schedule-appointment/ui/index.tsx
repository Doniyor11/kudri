import { ActionIcon, Button, Center, Input, Switch, Text } from "@mantine/core"
import cx from "clsx"
import { IMaskInput } from "react-imask"

import { useDatePickerStore } from "@/features/date-picker/model"
import { DatePicker } from "@/features/date-picker/ui"

import { ReactComponent as IconArrow } from "@/shared/assets/images/icon-arrow-left-2.svg"
import { ReactComponent as IconPen } from "@/shared/assets/images/icon-pencil.svg"

import s from "./styles.module.scss"

export const ScheduleAppointment = () => {
	const [setOpenDrawer] = useDatePickerStore((s) => [s.setOpenDrawer])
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

				<Input.Wrapper label={"Номер телефона"} className={s.inputWrapper}>
					<Input
						placeholder={"Номер телефона"}
						component={IMaskInput}
						mask="+998 (00) 000-00-00"
					/>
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
						setOpenDrawer(true)
					}}
				>
					Оплатить подписку
				</Button>
			</div>
			<DatePicker />
		</>
	)
}
