import clientApi from "@/shared/api/base-api.ts"
import { apiKeys } from "@/shared/constants/api-keys.ts"

export interface GetMasterCommentsParams {
	master_id: number
	offset: number
	limit: number
}

export const getMasterComments = async (params: GetMasterCommentsParams) => {
	const response = await clientApi.get<{ id: number; name: string }[]>(
		`${apiKeys.get_master_comments}`,
		{
			params,
		},
	)
	return response.data
}
