import { useQuery } from "@tanstack/react-query"
import { toast } from "react-toastify"

import { apiKeys } from "@/shared/constants/api-keys"

import { getUserGetOrder } from "./index.ts"

export const useUserGetOrderQuery = () => {
	return useQuery([apiKeys.user_get_orders], () => getUserGetOrder(), {
		select: (data) => data.data,
		onError: (error: any) => {
			toast.error(error.message)
		},
	})
}
