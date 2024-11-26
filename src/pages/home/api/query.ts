import { useMutation, useQuery } from "@tanstack/react-query"
import { toast } from "react-toastify"

import { apiKeys } from "@/shared/constants/api-keys"
import { useViewerStore } from "@/shared/stores/viewer"

import { checkUserRole, getUserGetOrder } from "./index.ts"

export const useUserGetOrderQuery = () => {
	const [userTgInfo] = useViewerStore((s) => [s.userTgInfo])
	const id = userTgInfo?.id
	return useQuery([apiKeys.user_get_orders, id], () => getUserGetOrder(id), {
		enabled: !!id,
		onError: (error: any) => {
			toast.error(error.message)
		},
	})
}

export const useCheckUserRoleQuery = () => {
	const [getUserInfo] = useViewerStore((s) => [s.getUserInfo])
	return useMutation((id: number | undefined) => checkUserRole(id), {
		onError: (error: any) => {
			toast.error(error.message)
		},
		onSuccess: (data) => {
			getUserInfo(data)
		},
	})
}
