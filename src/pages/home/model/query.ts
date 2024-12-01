import { useQuery } from "@tanstack/react-query"

import { apiKeys } from "@/shared/constants/api-keys"

import { getMasterList } from "./index.ts"

export const useGetMasterListQuery = (id: number | undefined) => {
	return useQuery([apiKeys.get_masters], () => getMasterList(id), {
		enabled: !!id,
		select: (data) => data.data,
	})
}
