export interface FormValues {
	work_experience: string
	specialization: string
	city: string
	address: string
	date_of_birthday: string
	name: string
	last_name: string
	middle_name: string
	photo: string
}

export interface UserId {
	user_id: number
}

export const initialValues: FormValues = {
	work_experience: "",
	specialization: "",
	city: "",
	address: "",
	date_of_birthday: "",
	name: "",
	last_name: "",
	middle_name: "",
	photo: "",
}
