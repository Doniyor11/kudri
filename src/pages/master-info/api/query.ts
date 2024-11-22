import { useQuery } from "@tanstack/react-query"
import { toast } from "react-toastify"

import { apiKeys } from "@/shared/constants/api-keys"

import { getGetUserRecords } from "./index.ts"

export const useGetUserRecordsQuery = (id: string | undefined) => {
	return useQuery([apiKeys.get_user_records, id], () => getGetUserRecords(id), {
		enabled: !!id,
		onError: (error: any) => {
			toast.error(error.message)
		},
	})
}
