import clientApi from "@/shared/api/base-api.ts"
import { apiKeys } from "@/shared/constants/api-keys.ts"

export interface GetMasterCommentsParams {
	master_id: number
	offset: number
	limit: number
}

export interface Comment {
	age: number
	comment: string
	comment_id: number
	created_at: number
	full_name: string
	user_tg_id: number
}

export const getMasterComments = async (params: GetMasterCommentsParams) => {
	const response = await clientApi.get<Comment[]>(
		`${apiKeys.get_master_comments}`,
		{
			params,
		},
	)
	return response.data
}
