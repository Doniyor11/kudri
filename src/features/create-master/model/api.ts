import clientApi from "@/shared/api/base-api.ts"
import { apiKeys } from "@/shared/constants/api-keys.ts"

import { FormValues, UserId } from "./types.ts"

export async function createMaster(body: UserId & FormValues) {
	const formData = new FormData()

	Object.entries(body).forEach(([key, value]) => {
		if (!value) return
		if (value instanceof Date) {
			formData.append(key, value.toLocaleDateString())
		} else {
			formData.append(key, value)
		}
	})

	const response = await clientApi.post(`${apiKeys.reg_master}`, formData)
	return response.data
}
