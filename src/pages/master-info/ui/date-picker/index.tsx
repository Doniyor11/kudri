import { Button, Text } from "@mantine/core"
import { DatePicker as DatePickerComponent } from "@mantine/dates"
import cx from "clsx"
import dayjs from "dayjs"
import "dayjs/locale/ru"
import { useMemo, useState } from "react"
import { When } from "react-if"
import { useNavigate, useParams } from "react-router-dom"

import { useMasterInfoStore } from "@/pages/master-info/model"
import {
	useGetAvailableDays,
	useGetAvailableTimes,
} from "@/pages/master-info/model/query.ts"

import { getValueFromGivenObjectByKey } from "@/shared/libs/utils.ts"

import s from "./styles.module.scss"

dayjs.locale("ru")

const DatePicker = () => {
	const navigate = useNavigate()
	const params = useParams()
	const [calendarPeriod, setCalendarPeriod] = useState({
		month: dayjs().month() + 1,
		year: dayjs().year(),
	})

	const [updateOrderValues, orderValues] = useMasterInfoStore((s) => [
		s.updateOrderValues,
		s.orderValues,
	])

	const { data: busyDays } = useGetAvailableDays({
		...calendarPeriod,
		service_id: orderValues.service_id,
		master_id: params.id,
	})

	const { data: dataTimes } = useGetAvailableTimes({
		order_date: orderValues.order_date,
		service_id: orderValues.service_id,
		master_id: params.id,
	})

	const handleCalendarPeriod = (date: Date) => {
		const month = dayjs(date).month() + 1
		const year = dayjs(date).year()
		setCalendarPeriod({ month, year })
	}

	const onClose = () => {
		navigate(-1)
	}

	const validDates = useMemo(() => {
		return (
			orderValues.order_date && orderValues.start_time && orderValues.end_time
		)
	}, [orderValues.order_date, orderValues.start_time, orderValues.end_time])

	return (
		<>
			<DatePickerComponent
				// value={value}
				onChange={(date) => {
					updateOrderValues({
						key: "order_date",
						value: date ? dayjs(date).format("YYYY-MM-DD") : null,
					})
				}}
				excludeDate={(date) => {
					const day = dayjs(date).format("DD").toString()
					return busyDays
						? Boolean(
								busyDays?.find((i) =>
									String(i)?.length === 1 ? `0${i}` === day : String(i) === day,
								),
						  )
						: false
				}}
				onMonthSelect={handleCalendarPeriod}
				onNextMonth={handleCalendarPeriod}
				onPreviousMonth={handleCalendarPeriod}
				onYearSelect={handleCalendarPeriod}
				onNextYear={handleCalendarPeriod}
				onPreviousYear={handleCalendarPeriod}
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
				{/*<Text*/}
				{/*	component={"p"}*/}
				{/*	className={s.time}*/}
				{/*	onClick={() => {*/}
				{/*		updateOrderValues({*/}
				{/*			key: "start_time",*/}
				{/*			value: "08:00:39.698Z",*/}
				{/*		})*/}
				{/*		updateOrderValues({*/}
				{/*			key: "end_time",*/}
				{/*			value: "12:00:39.698Z",*/}
				{/*		})*/}
				{/*	}}*/}
				{/*>*/}
				{/*	8:00*/}
				{/*</Text>*/}
				{/*	<Text component={"p"} className={cx(s.time, s.disable)}>*/}
				{/*		12:00*/}
				{/*	</Text>*/}
				{dataTimes?.map((time, index) => (
					<Text
						component={"p"}
						className={cx(s.time, orderValues.order_date === time && s.active)}
						key={index}
						onClick={() => {
							updateOrderValues({
								key: "start_time",
								value: time,
							})
							updateOrderValues({
								key: "end_time",
								value: time,
							})
						}}
					>
						12:00
					</Text>
				))}

				{/*<Text component={"p"} className={s.time}>*/}
				{/*	15:00*/}
				{/*</Text>*/}
				{/*<Text component={"p"} className={cx(s.time, s.active)}>*/}
				{/*	16:00*/}
				{/*</Text>*/}
				{/*<Text component={"p"} className={s.time}>*/}
				{/*	17:30*/}
				{/*</Text>*/}
				<When condition={orderValues.order_date}>
					<Text component={"p"} className={cx(s.time, s.value)}>
						{dayjs(orderValues.order_date).format("DD MMMM")}{" "}
						{getValueFromGivenObjectByKey(orderValues, "start_time", "")}{" "}
						{getValueFromGivenObjectByKey(orderValues, "end_time", "")}
					</Text>
				</When>
			</div>
			<Button className={s.btn} onClick={onClose} disabled={!validDates}>
				Выбрать эту дату и время
			</Button>
		</>
	)
}

export default DatePicker
