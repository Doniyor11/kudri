import { Service } from "@/shared/stores/viewer/types.ts"

import clientApi from "../../api/base-api.ts"
import { apiKeys } from "../../constants/api-keys.ts"

export const webUserInfo = async (tg_id: number | undefined) => {
	const response = await clientApi.post(`${apiKeys.check_user_role}`, {
		tg_id,
	})
	return response.data
}

export const getServiceList = async (tg_id: number | undefined) => {
	const response = await clientApi.get<Service[]>(
		`${apiKeys.service_list}/${tg_id}`,
	)
	return response.data
}

export const getMasterCurrency = async (master_id: number | undefined) => {
	const response = await clientApi.get<{
		data: string
	}>(`${apiKeys.get_master_currency}/${master_id}`)
	return response.data
}
