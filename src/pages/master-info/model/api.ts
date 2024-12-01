import clientApi from "@/shared/api/base-api.ts"
import { apiKeys } from "@/shared/constants/api-keys.ts"

import {
	AvailableDateParams,
	AvailableTimesParams,
	IMasterDetail,
	OrderCreate,
} from "./types.ts"

export const getGetMasterDetail = async (master_id: string | undefined) => {
	const response = await clientApi.get<IMasterDetail>(
		`${apiKeys.master_detail}/${master_id}`,
	)
	return response.data
}

export const getAvailableDays = async (params: AvailableDateParams) => {
	const response = await clientApi.get<IMasterDetail>(
		`master/${params.master_id}/service/${params.service_id}/${apiKeys.availableDays}?month=${params.month}&year=${params.year}`,
	)
	return response.data
}

export const getAvailableTimes = async (params: AvailableTimesParams) => {
	const response = await clientApi.get<string[]>(
		`master/${params.master_id}/service/${params.service_id}/${apiKeys.availableTimes}?order_date=${params.order_date}`,
	)
	return response.data
}

export const ordersCreate = async (body: OrderCreate) => {
	const response = await clientApi.post(apiKeys.orders_create, body)
	return response.data
}
