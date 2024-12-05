import clientApi from "@/shared/api/base-api.ts"
import { apiKeys } from "@/shared/constants/api-keys.ts"

import { MastersOrders } from "./types.ts"

export const getMasterOrders = async (id: number | undefined) => {
	const response = await clientApi.get<MastersOrders[]>(
		`${apiKeys.masters_orders}?master_id=${id}`,
	)
	return response.data
}

export const acceptOrder = async (order_id: number) => {
	const response = await clientApi.put(`order/${order_id}/accept`)
	return response.data
}

export const declineOrder = async (order_id: number) => {
	const response = await clientApi.put(`order/${order_id}/decline`)
	return response.data
}
