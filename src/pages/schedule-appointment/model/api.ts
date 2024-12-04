import dayjs from "dayjs"

import clientApi from "@/shared/api/base-api.ts"
import { apiKeys } from "@/shared/constants/api-keys.ts"

import { FormValuesAllFields } from "./types.ts"

export async function createOrder(
	body: FormValuesAllFields & { master_id: string },
) {
	const payload = {
		...body,
		chosen_day: dayjs(body.chosen_day).format("DD"),
		chosen_month: dayjs(body.chosen_day).format("MM"),
		chosen_year: dayjs(body.chosen_day).format("YYYY"),
	}

	const response = await clientApi.post(
		`${apiKeys.order_create_master}`,
		payload,
	)
	return response.data
}
