import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"

import { apiKeys } from "@/shared/constants/api-keys.ts"

import { acceptOrder, declineOrder, getMasterOrders } from "./api.ts"

export const useGetMasterOrdersQuery = (id: number | undefined) => {
	return useQuery([apiKeys.masters_orders], () => getMasterOrders(id), {
		enabled: !!id,
		select: (data) => data || [],
	})
}

export const useAcceptOrderQuery = () => {
	const queryClient = useQueryClient()
	return useMutation(acceptOrder, {
		onSuccess: (data) => {
			queryClient.invalidateQueries({
				queryKey: [apiKeys.masters_orders],
			})
			toast.success(data.status)
		},
	})
}

export const useDeclineOrderQuery = () => {
	const queryClient = useQueryClient()
	return useMutation(declineOrder, {
		onSuccess: (data) => {
			queryClient.invalidateQueries({
				queryKey: [apiKeys.masters_orders],
			})
			toast.success(data.status)
		},
	})
}
