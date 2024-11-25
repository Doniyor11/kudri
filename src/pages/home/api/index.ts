import clientApi from "@/shared/api/base-api.ts"
import { apiKeys } from "@/shared/constants/api-keys.ts"

export const getUserGetOrder = async (tg_id: number | undefined) => {
	const response = await clientApi.get(`${apiKeys.user_get_orders}`, {
		params: {
			tg_id,
		},
	})
	return response.data
}

export const checkUserRole = async (tg_id: number | undefined) => {
	const response = await clientApi.post(`${apiKeys.check_user_role}`, {
		tg_id,
	})
	return response.data
}
