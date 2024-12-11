import clientApi from "@/shared/api/base-api.ts"
import { apiKeys } from "@/shared/constants/api-keys.ts"

import {
	AvailableDateParams,
	AvailableTimesParams,
	IFavoritesCreate,
	IMasterDetail,
	OrderCreate,
} from "./types.ts"

export interface IGetMastersParams {
	master_id: number | undefined
	tg_id: number | undefined
}

export const getGetMasterDetail = async (params: IGetMastersParams) => {
	const response = await clientApi.get<IMasterDetail>(
		`${apiKeys.master_detail}/${params.master_id}?tg_id=${params.tg_id}`,
	)
	return response.data
}

export const getAvailableDays = async (params: AvailableDateParams) => {
	const response = await clientApi.get<number[]>(
		`master/${params.master_id}/service/${params.service_id}/${apiKeys.availableDays}?month=${params.month}&year=${params.year}`,
	)
	return response.data
}

export const getAvailableTimes = async (params: AvailableTimesParams) => {
	const response = await clientApi.get<
		| string[]
		| {
				detail: string
		  }
	>(
		`master/${params.master_id}/service/${params.service_id}/${apiKeys.availableTimes}?order_date=${params.order_date}`,
	)
	return response.data
}

export const ordersCreate = async (body: OrderCreate) => {
	const response = await clientApi.post(apiKeys.orders_create, body)
	return response.data
}

export const favoritesCreate = async (body: IFavoritesCreate) => {
	const response = await clientApi.post(apiKeys.favorites, body)
	return response.data
}

export const deleteFavorite = async (body: IGetMastersParams) => {
	const response = await clientApi.delete(
		`${apiKeys.favorites}?master_id=${body.master_id}&tg_id=${body.tg_id}`,
	)
	return response.data
}
