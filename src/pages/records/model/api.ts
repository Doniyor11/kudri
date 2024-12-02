import clientApi from "@/shared/api/base-api.ts"
import { apiKeys } from "@/shared/constants/api-keys.ts"

import { MastersOrders } from "./types.ts"

export const getMasterOrders = async (id: number | undefined) => {
	const response = await clientApi.get<MastersOrders[]>(
		`${apiKeys.masters_orders}/${id}/orders`,
	)
	return response.data
}
