import clientApi from "@/shared/api/base-api.ts"
import { apiKeys } from "@/shared/constants/api-keys.ts"

export const getUserGetOrdersApi = async () => {
	const response = await clientApi.get(apiKeys.user_get_orders,{
		params:{
			tg_id:1
		}
	})
	return response?.data?.data
}
export const getUserGetOrderApi = async (id: number | undefined) => {
	const response = await clientApi.get(`${apiKeys.user_get_orders}/${id}`)
	return response?.data?.data
}
