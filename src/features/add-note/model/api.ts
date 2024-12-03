import clientApi from "@/shared/api/base-api.ts"
import { apiKeys } from "@/shared/constants/api-keys.ts"

import { FormValues } from "./types.ts"

export async function changeNotes(body: FormValues) {
	const formData = new FormData()

	Object.entries(body).forEach(([key, value]) => {
		if (!value) return
		formData.append(key, value)
	})

	const response = await clientApi.post(`${apiKeys.notes_master_id}`, formData)
	return response.data
}
