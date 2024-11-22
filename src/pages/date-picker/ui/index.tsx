import { Button, Text } from "@mantine/core"
import { DatePicker as DatePickerComponent } from "@mantine/dates"
import cx from "clsx"
import dayjs from "dayjs"
import "dayjs/locale/ru"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

import s from "./styles.module.scss"

dayjs.locale("ru")

export const DatePicker = () => {
	const navigate = useNavigate()

	const [value, setValue] = useState<Date | null>(null)

	const onClose = () => {
		navigate(-1)
	}
	return (
		<>
			<DatePickerComponent
				value={value}
				onChange={setValue}
				allowDeselect
				size={"lg"}
				locale={"ru"}
				className={s.calendar}
				classNames={{
					day: s.calendarDay,
					weekday: s.calendarWeekday,
					calendarHeader: s.calendarHeader,
					calendarHeaderLevel: s.calendarHeaderLevel,
				}}
			/>

			<div className={s.times}>
				<Text component={"p"} className={s.time}>
					8:00
				</Text>
				<Text component={"p"} className={cx(s.time, s.disable)}>
					12:00
				</Text>
				<Text component={"p"} className={s.time}>
					12:00
				</Text>
				<Text component={"p"} className={s.time}>
					15:00
				</Text>
				<Text component={"p"} className={cx(s.time, s.active)}>
					16:00
				</Text>
				<Text component={"p"} className={s.time}>
					17:30
				</Text>
				<Text component={"p"} className={cx(s.time, s.value)}>
					13 сентября, 16:00
				</Text>
			</div>
			<Button className={s.btn} onClick={onClose}>
				Выбрать эту дату и время
			</Button>
		</>
	)
}
