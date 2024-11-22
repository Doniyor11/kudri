import { useQuery } from "@tanstack/react-query"
import { toast } from "react-toastify"

import { apiKeys } from "@/shared/constants/api-keys"

import { getUserGetOrder } from "./index.ts"

export const useUserGetOrderQuery = (id: number | undefined) => {
	return useQuery([apiKeys.user_get_orders, id], () => getUserGetOrder(id), {
		enabled: !!id,
		onError: (error: any) => {
			toast.error(error.message)
		},
	})
}
