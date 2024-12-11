export interface IMasterDetail {
	address: null | string
	description: null | string
	city: null | string
	is_active: boolean
	is_favorite: boolean
	lat: null | number
	lon: null | number
	tg_id: number
	name: string
	image: string
	date_of_birthday: string
	specialization: string
	services: Service[]
	subscription_duration: string
	work_experience: null | number
}

interface Service {
	id: number
	price: number
	service_name: string
	time: number
}

export interface InitialState {
	orderValues: {
		order_date: string | null
		start_time: string | null
		service_id: number | null
	}
}

export interface IMasterInfoStore extends InitialState {
	updateOrderValues: <
		Key extends keyof InitialState["orderValues"],
		Value extends InitialState["orderValues"][Key],
	>({
		key,
		value,
	}: {
		key: Key
		value: Value
	}) => void

	clearOrderValues: () => void
}

export interface AvailableDateParams {
	master_id: string | undefined
	service_id: number | null
	month: number
	year: number
}

export interface AvailableTimesParams {
	master_id: string | undefined
	service_id: number | null
	order_date: string | null
}

export interface OrderCreate {
	master_id: number
	user_id: number
	order_date: string
	service_id: number
	start_time: string
	accepted: boolean
}

export interface IFavoritesCreate {
	master_id: number
	user_id: number
}
