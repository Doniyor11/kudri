import clientApi from "@/shared/api/base-api.ts"
import { apiKeys } from "@/shared/constants/api-keys.ts"

import { MasterList } from "./types.ts"

export const getMasterList = async (tg_id: number | undefined) => {
	const response = await clientApi.get<{ data: MasterList[] }>(
		`${apiKeys.get_masters}`,
		{
			params: {
				tg_id,
			},
		},
	)
	return response.data
}
