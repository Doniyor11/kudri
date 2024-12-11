import { useMutation, useQuery } from "@tanstack/react-query"

import { apiKeys } from "../../constants/api-keys.ts"
import { ViewerInfo } from "../../types/example-user.ts"
import { getMasterCurrency, getServiceList, webUserInfo } from "./api"
import { useViewerStore } from "./index.ts"

export const useUserInfoQuery = () => {
	const [getUserInfo] = useViewerStore((s) => [s.getUserInfo])
	return useMutation((id: number | undefined) => webUserInfo(id), {
		onSuccess: (data: ViewerInfo) => {
			getUserInfo(data)
		},
	})
}

export const useServiceList = () => {
	const [userTgInfo] = useViewerStore((s) => [s.userTgInfo])
	return useQuery(
		[apiKeys.service_list],
		() => getServiceList(userTgInfo?.id),
		{
			enabled: !!userTgInfo?.id,
			select: (data) => data || [],
		},
	)
}

export const useMasterCurrency = (tg_id: number | undefined) => {
	return useQuery(
		[apiKeys.get_master_currency, tg_id],
		() => getMasterCurrency(tg_id),
		{
			enabled: !!tg_id,
			select: (data) => data.data,
		},
	)
}
