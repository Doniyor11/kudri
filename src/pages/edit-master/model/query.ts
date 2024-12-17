import { useMutation, useQueryClient } from "@tanstack/react-query"

import { apiKeys } from "@/shared/constants/api-keys.ts"

import { deleteService, serviceCreate, updateMaster } from "./api.ts"

export const useEditMasterQuery = ({
	onSuccess,
}: {
	onSuccess: () => void
}) => {
	return useMutation(updateMaster, {
		onSuccess: () => {
			onSuccess()
			// toast.success(data.status)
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
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: [apiKeys.service_list],
			})
			onSuccess()
			// toast.success(data.status)
		},
	})
}

export const useDeleteServiceQuery = () => {
	const queryClient = useQueryClient()

	return useMutation(deleteService, {
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: [apiKeys.service_list],
			})
			// toast.success(data.status)
		},
	})
}
