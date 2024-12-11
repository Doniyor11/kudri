import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"

import {
	AvailableDateParams,
	AvailableTimesParams,
} from "@/pages/master-info/model/types.ts"

import { apiKeys } from "@/shared/constants/api-keys"

import {
	deleteFavorite,
	favoritesCreate,
	getAvailableDays,
	getAvailableTimes,
	getGetMasterDetail,
	IGetMastersParams,
	ordersCreate,
} from "./api.ts"

export const useGetMasterDetailQuery = (params: IGetMastersParams) => {
	return useQuery(
		[apiKeys.master_detail, params.master_id, params.tg_id],
		() => getGetMasterDetail(params),
		{
			enabled: !!params.master_id && !!params.tg_id,
		},
	)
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
			onSuccess: (data) => {
				if (!Array.isArray(data) && data?.detail) {
					toast.success(data.detail)
				}
			},
			// select: (data) => (Array.isArray(data) ? data : []),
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

export const useFavoritesCreateMutation = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: favoritesCreate,
		onSuccess: (data) => {
			queryClient.invalidateQueries({
				queryKey: [apiKeys.master_detail],
			})
			toast.success(data.status)
		},
	})
}

export const useFavoritesDeleteMutation = () => {
	const queryClient = useQueryClient()
	return useMutation({
		mutationFn: deleteFavorite,
		onSuccess: (data) => {
			queryClient.invalidateQueries({
				queryKey: [apiKeys.master_detail],
			})
			toast.success(data.status)
		},
	})
}
