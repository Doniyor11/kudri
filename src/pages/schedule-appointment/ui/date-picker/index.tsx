import { Button, Text } from "@mantine/core"
import { DatePicker as DatePickerComponent } from "@mantine/dates"
import cx from "clsx"
import dayjs from "dayjs"
import "dayjs/locale/ru"
import { useMemo, useState } from "react"
import { When } from "react-if"
import { useNavigate } from "react-router-dom"

import {
	useGetAvailableDays,
	useGetAvailableTimes,
} from "@/pages/master-info/model/query.ts"
import { useScheduleAppointmentStore } from "@/pages/schedule-appointment/model"
import { useCreateOrderMutation } from "@/pages/schedule-appointment/model/query.ts"

import { AppPages } from "@/shared/constants/routes.ts"
import { getValueFromGivenObjectByKey } from "@/shared/libs/utils.ts"
import { useViewerStore } from "@/shared/stores/viewer"

import s from "./styles.module.scss"

dayjs.locale("ru")

const DatePicker = () => {
	const navigate = useNavigate()
	const [calendarPeriod, setCalendarPeriod] = useState({
		day: new Date(),
		month: dayjs().month() + 1,
		year: dayjs().year(),
	})

	const [updateOrderValues, formValues, clearOrderValues] =
		useScheduleAppointmentStore((s) => [
			s.updateOrderValues,
			s.formValues,
			s.clearOrderValues,
		])
	const [webAppUser] = useViewerStore((s) => [s.webAppUser])

	const { data: busyDays } = useGetAvailableDays({
		...calendarPeriod,
		service_id: formValues.service_id,
		master_id: webAppUser?.master_id?.toString(),
	})

	const { data: dataTimes } = useGetAvailableTimes({
		order_date: formValues.chosen_day,
		service_id: formValues.service_id,
		master_id: webAppUser?.master_id?.toString(),
	})

	const handleCalendarPeriod = (date: Date) => {
		const month = dayjs(date).month() + 1
		const year = dayjs(date).year()
		setCalendarPeriod({ month, year, day: date })
	}

	const { mutate, isLoading } = useCreateOrderMutation({
		onSuccess: () => {
			navigate(AppPages.RecordsPage)
			clearOrderValues()
		},
	})

	const handleSubmit = () => {
		if (!webAppUser?.master_id) return
		mutate({
			...formValues,
			master_id: webAppUser.master_id.toString(),
		})
	}

	const validDates = useMemo(() => {
		return formValues.chosen_day && formValues.start_time
	}, [formValues.chosen_day, formValues.start_time])

	return (
		<>
			<DatePickerComponent
				// value={value}
				onChange={(date) => {
					updateOrderValues({
						key: "chosen_day",
						value: date ? dayjs(date).format("YYYY-MM-DD") : "",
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
				className={s.calendar}
				minDate={new Date()}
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
				classNames={{
					day: s.calendarDay,
					weekday: s.calendarWeekday,
					calendarHeader: s.calendarHeader,
					calendarHeaderLevel: s.calendarHeaderLevel,
				}}
			/>

			<div className={s.times}>
				{Array.isArray(dataTimes) &&
					dataTimes?.map((time, index) => (
						<Text
							component={"p"}
							className={cx(s.time, formValues.start_time === time && s.active)}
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
			<When condition={formValues.chosen_day}>
				<Text component={"p"} className={cx(s.time, s.timeBottom)}>
					{dayjs(formValues.chosen_day).format("DD MMMM")}{" "}
					{getValueFromGivenObjectByKey(formValues, "start_time", "")}
				</Text>
			</When>
			<Button
				className={s.btn}
				onClick={handleSubmit}
				disabled={!validDates}
				loading={isLoading}
			>
				Выбрать эту дату и время
			</Button>
		</>
	)
}

export default DatePicker
