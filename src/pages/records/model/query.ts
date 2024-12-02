import { useQuery } from "@tanstack/react-query"

import { apiKeys } from "@/shared/constants/api-keys.ts"

import { getMasterOrders } from "./api.ts"

export const useGetMasterOrdersQuery = (id: number | undefined) => {
	return useQuery([apiKeys.masters_orders], () => getMasterOrders(id), {
		enabled: !!id,
		select: (data) => data || [],
	})
}
