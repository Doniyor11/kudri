import clientApi from "@/shared/api/base-api.ts"
import { apiKeys } from "@/shared/constants/api-keys.ts"

export const getMasterLink = async (id: number | undefined) => {
	const response = await clientApi.get<{ unique_link: string }>(
		`master/${id}/${apiKeys.master_link}`,
	)
	return response.data
}
