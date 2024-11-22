import clientApi from "@/shared/api/base-api.ts"
import { apiKeys } from "@/shared/constants/api-keys.ts"

export const getGetUserRecords = async (order_id: string | undefined) => {
	const response = await clientApi.get(`${apiKeys.get_user_records}`, {
		params: {
			order_id,
		},
	})
	return response.data
}
