import { useMutation } from "@tanstack/react-query"
import { toast } from "react-toastify"

import { createMaster } from "./api.ts"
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
