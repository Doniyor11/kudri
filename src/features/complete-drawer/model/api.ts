import clientApi from "@/shared/api/base-api.ts"
import { apiKeys } from "@/shared/constants/api-keys.ts"

export async function completeOrder(orderId: number) {
	const response = await clientApi.put(`order/${orderId}/${apiKeys.complete}`)
	return response.data
}
