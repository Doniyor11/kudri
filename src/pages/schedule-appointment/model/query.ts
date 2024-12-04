import { useMutation } from "@tanstack/react-query"
import { toast } from "react-toastify"

import { createOrder } from "./api.ts"

export const useCreateOrderMutation = ({
	onSuccess,
}: {
	onSuccess: () => void
}) => {
	return useMutation({
		mutationFn: createOrder,
		onSuccess: (data) => {
			onSuccess()
			toast.success(data.status)
		},
	})
}
