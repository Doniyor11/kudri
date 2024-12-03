import { useMutation } from "@tanstack/react-query"
import { toast } from "react-toastify"

import { changeNotes } from "./api.ts"
import { FormValues } from "./types.ts"

export const useChangeNotesQuery = ({
	onSuccess,
}: {
	onSuccess: () => void
}) => {
	return useMutation((body: FormValues) => changeNotes(body), {
		onSuccess: (data) => {
			onSuccess()
			toast.success(data.status)
		},
	})
}
