import { useMutation, useQuery } from "@tanstack/react-query"
import { useLocation } from "react-router-dom"

import { apiKeys } from "../../constants/api-keys.ts"
import { ViewerInfo } from "../../types/example-user.ts"
import { getMasterCurrency, getServiceList, webUserInfo } from "./api"
import { useViewerStore } from "./index.ts"

export const useUserInfoQuery = () => {
	const [getUserInfo] = useViewerStore((s) => [s.getUserInfo])
	const location = useLocation()
	return useMutation((id: number | undefined) => webUserInfo(id), {
		onSuccess: (data: ViewerInfo) => {
			getUserInfo(data, location.pathname)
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
		[apiKeys.get_master_currency],
		() => getMasterCurrency(tg_id),
		{
			enabled: !!tg_id,
			select: (data) => data.data || "",
		},
	)
}
