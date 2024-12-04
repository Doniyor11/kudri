import { useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "react-toastify"

import { apiKeys } from "@/shared/constants/api-keys.ts"

import { createMaster, deleteService, serviceCreate } from "./api.ts"
import { FormValues, UserId } from "./types.ts"

export const useCreateMasterQuery = ({
	onSuccess,
}: {
	onSuccess: () => void
}) => {
	return useMutation((body: UserId & FormValues) => createMaster(body), {
		onSuccess: (data) => {
			onSuccess()
			toast.success(data.status)
		},
	})
}

export const useCreateServiceQuery = ({
	onSuccess,
}: {
	onSuccess: () => void
}) => {
	const queryClient = useQueryClient()

	return useMutation(serviceCreate, {
		onSuccess: (data) => {
			queryClient.invalidateQueries({
				queryKey: [apiKeys.service_list],
			})
			onSuccess()
			toast.success(data.status)
		},
	})
}

export const useDeleteServiceQuery = () => {
	const queryClient = useQueryClient()

	return useMutation(deleteService, {
		onSuccess: (data) => {
			queryClient.invalidateQueries({
				queryKey: [apiKeys.service_list],
			})
			toast.success(data.status)
		},
	})
}
