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

const SelectDateForNewRecordPage = () => {
	const navigate = useNavigate()
	const params = useParams()
	const [calendarPeriod, setCalendarPeriod] = useState({
		day: new Date(),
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
		setCalendarPeriod({ month, year, day: date })
	}

	const onClose = () => {
		navigate(-1)
	}

	const validDates = useMemo(() => {
		return orderValues.order_date && orderValues.start_time
	}, [orderValues.order_date, orderValues.start_time])

	return (
		<>
			<DatePickerComponent
				value={
					orderValues.order_date ? new Date(orderValues.order_date) : undefined
				}
				onChange={(date) => {
					updateOrderValues({
						key: "order_date",
						value: date ? dayjs(date).format("YYYY-MM-DD") : null,
					})
					updateOrderValues({
						key: "start_time",
						value: "",
					})
				}}
				excludeDate={(date) => {
					const day = dayjs(date).format("DD").toString()
					return busyDays
						? !busyDays?.find((i) =>
								String(i)?.length === 1 ? `0${i}` === day : String(i) === day,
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
				minDate={new Date()}
				className={s.calendar}
				classNames={{
					day: s.calendarDay,
					weekday: s.calendarWeekday,
					calendarHeader: s.calendarHeader,
					calendarHeaderLevel: s.calendarHeaderLevel,
				}}
				renderDay={(date) => {
					const day = dayjs(date).format("DD").toString()
					const isAfter = dayjs(date).isAfter(new Date())
					const isBusy =
						!busyDays?.find((i) =>
							String(i)?.length === 1 ? `0${i}` === day : String(i) === day,
						) &&
						dayjs(calendarPeriod.day).isSame(date, "month") &&
						isAfter
					return (
						<div className={cx([isBusy && s.busyDay])}>{date.getDate()}</div>
					)
				}}
			/>

			<div className={s.times}>
				{Array.isArray(dataTimes) &&
					dataTimes?.map((time, index) => (
						<Text
							component={"p"}
							className={cx(
								s.time,
								orderValues.start_time === time && s.active,
							)}
							key={index}
							onClick={() => {
								updateOrderValues({
									key: "start_time",
									value: time,
								})
							}}
						>
							{time.toString()}
						</Text>
					))}
			</div>
			<When condition={orderValues.order_date}>
				<Text component={"p"} className={cx(s.time, s.timeBottom)}>
					{dayjs(orderValues.order_date).format("DD MMMM")}{" "}
					{getValueFromGivenObjectByKey(orderValues, "start_time", "")}
				</Text>
			</When>
			<Button className={s.btn} onClick={onClose} disabled={!validDates}>
				Выбрать эту дату и время
			</Button>
		</>
	)
}

export default SelectDateForNewRecordPage
