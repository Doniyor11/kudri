import { useMutation, useQuery } from "@tanstack/react-query"
import { toast } from "react-toastify"

import {
	AvailableDateParams,
	AvailableTimesParams,
} from "@/pages/master-info/model/types.ts"

import { apiKeys } from "@/shared/constants/api-keys"

import {
	getAvailableDays,
	getAvailableTimes,
	getGetMasterDetail,
	ordersCreate,
} from "./api.ts"

export const useGetMasterDetailQuery = (id: string | undefined) => {
	return useQuery([apiKeys.master_detail, id], () => getGetMasterDetail(id), {
		enabled: !!id,
	})
}

export const useGetAvailableDays = (params: AvailableDateParams) => {
	return useQuery(
		[
			apiKeys.availableDays,
			params.month,
			params.year,
			params.service_id,
			params.master_id,
		],
		() => getAvailableDays(params),
		{
			enabled: !!params.master_id && !!params.service_id,
			select: (data) => data || [],
		},
	)
}

export const useGetAvailableTimes = (params: AvailableTimesParams) => {
	return useQuery(
		[
			apiKeys.availableTimes,
			params.order_date,
			params.service_id,
			params.master_id,
		],
		() => getAvailableTimes(params),
		{
			enabled: !!params.master_id && !!params.service_id && !!params.order_date,
		},
	)
}

export const useOrdersCreateMutation = ({
	onSuccess,
}: {
	onSuccess: () => void
}) => {
	return useMutation({
		mutationFn: ordersCreate,
		onSuccess: (data) => {
			onSuccess()
			toast.success(data.status)
		},
	})
}
