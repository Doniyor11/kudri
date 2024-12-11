export interface FormValues {
	name: string
	last_name: string
	phone_number: string
	service_id: number | null
}

interface DateValues {
	chosen_day: string
	start_time: string
}

export const initialValues: FormValues = {
	// chosen_day: null,
	// chosen_month: null,
	// chosen_year: null,
	last_name: "",
	name: "",
	phone_number: "",
	service_id: null,
}

export type FormValuesAllFields = FormValues & DateValues

export interface InitialState {
	formValues: FormValuesAllFields
}

export interface IScheduleAppointmentStore extends InitialState {
	setFirstStepValues: (values: FormValues) => void
	updateOrderValues: <
		Key extends keyof InitialState["formValues"],
		Value extends InitialState["formValues"][Key],
	>({
		key,
		value,
	}: {
		key: Key
		value: Value
	}) => void
	clearOrderValues: () => void
}
