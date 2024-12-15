import dayjs from "dayjs"

import clientApi from "@/shared/api/base-api.ts"
import { apiKeys } from "@/shared/constants/api-keys.ts"

import { FormValues, IServiceCreate } from "./types.ts"

const setFormData = (body: FormValues & { master_id: number }) => {
	const formData = new FormData()

	Object.entries(body).forEach(([key, value]) => {
		if (!value) return
		if (value instanceof Date) {
			formData.append(key, dayjs(value).format("YYYY-MM-DD"))
		} else {
			formData.append(key, value as string)
		}
	})

	return formData
}

export async function updateMaster(body: FormValues & { master_id: number }) {
	const response = await clientApi.put(
		`${apiKeys.update_master}`,
		setFormData(body),
	)
	return response.data
}

export const serviceCreate = async (body: IServiceCreate) => {
	const formData = new FormData()

	Object.entries(body).forEach(([key, value]) => {
		if (!value) return
		formData.append(key, value)
	})
	const res = await clientApi.post(apiKeys.service_create, formData)
	return res.data
}

export const deleteService = async (id: number) => {
	const res = await clientApi.delete(`${apiKeys.service_delete}/${id}`)
	return res.data
}
