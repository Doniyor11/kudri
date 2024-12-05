export interface FormValues {
	work_experience: string
	specialization: string
	city: string
	address: string
	date_of_birthday: string
	name: string
	last_name: string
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
	photo: "",
}

export interface IServiceCreate {
	master_id: number
	service_name: string
	price: number
	time: number
}

export interface IInitialState {
	isModalOpen: boolean
	paymentLink: string
}

export interface ICreateMasterStore extends IInitialState {
	setIsModalOpen: (isOpen: boolean, url: string) => void
}
