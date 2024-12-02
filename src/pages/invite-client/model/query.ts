import { useQuery } from "@tanstack/react-query"

import { apiKeys } from "@/shared/constants/api-keys.ts"

import { getMasterLink } from "./api"

export const useGetMasterLinkQuery = (id: number | undefined) => {
	return useQuery([apiKeys.master_link], () => getMasterLink(id), {
		enabled: !!id,
		select: (data) => data?.unique_link,
	})
}
