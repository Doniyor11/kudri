import { localEnv } from "@/shared/constants/env.ts"

export interface FormValues {
	work_experience: string
	specialization: string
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
	address: "",
	date_of_birthday: "",
	name: "",
	last_name: "",
	photo: "",
}

export interface IServiceCreate {
	tg_id: number | ""
	service_name: string
	price: number | ""
	time: number | ""
}

export interface IInitialState {
	formValues: FormValues
	serviceList: IServiceCreate[]
}

export interface ICreateMasterStore extends IInitialState {
	setFormValues: (values: FormValues) => void
	setServiceList: (values: IServiceCreate) => void
	removeService: (serviceName: string) => void
	removeFieldFromStorage: (
		field:
			| localEnv.CREATE_MASTER_FORM_VALUES
			| localEnv.CREATE_MASTER_SERVICE_LIST,
	) => void
}
