import clientApi from "@/shared/api/base-api.ts"
import { apiKeys } from "@/shared/constants/api-keys.ts"

interface Services {
	service_name: string
	price: number
	time: number
}

interface MasterList {
	name: string
	photo: string | null
	services: Services[]
}

export const getUserGetOrder = async () => {
	const response = await clientApi.get<{ data: MasterList[] }>(
		`${apiKeys.master_list}`,
	)
	return response.data
}
