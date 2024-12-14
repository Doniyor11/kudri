import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"

import { apiKeys } from "@/shared/constants/api-keys.ts"

import { completeOrder } from "./api.ts"

export const useCompleteOrderQuery = ({
	onSuccess,
}: {
	onSuccess: () => void
}) => {
	const queryClient = useQueryClient()
	return useMutation((orderId: number) => completeOrder(orderId), {
		onSuccess: (data) => {
			queryClient.invalidateQueries({
				queryKey: [apiKeys.masters_orders],
			})
			onSuccess()
			toast.success(data?.detail)
		},
	})
}
