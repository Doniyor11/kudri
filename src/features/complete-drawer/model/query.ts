import { useMutation } from "@tanstack/react-query"
import { toast } from "react-toastify"

import { completeOrder } from "./api.ts"

export const useCompleteOrderQuery = ({
	onSuccess,
}: {
	onSuccess: () => void
}) => {
	return useMutation((orderId: number) => completeOrder(orderId), {
		onSuccess: (data) => {
			onSuccess()
			toast.success(data.status)
		},
	})
}
