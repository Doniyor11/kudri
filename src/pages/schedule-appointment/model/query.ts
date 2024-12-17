import { useMutation } from "@tanstack/react-query"

import { createOrder } from "./api.ts"

export const useCreateOrderMutation = ({
	onSuccess,
}: {
	onSuccess: () => void
}) => {
	return useMutation({
		mutationFn: createOrder,
		onSuccess: () => {
			onSuccess()
			// toast.success(data.status)
		},
	})
}
