import { useMutation, useQueryClient } from "@tanstack/react-query"

import { apiKeys } from "@/shared/constants/api-keys.ts"

import { changeNotes } from "./api.ts"
import { FormValues } from "./types.ts"

export const useChangeNotesQuery = ({
	onSuccess,
}: {
	onSuccess: () => void
}) => {
	const queryClient = useQueryClient()

	return useMutation((body: FormValues) => changeNotes(body), {
		onSuccess: () => {
			queryClient.invalidateQueries({
				queryKey: [apiKeys.masters_orders],
			})
			onSuccess()
			// toast.success(data.status)
		},
	})
}
