import { useMutation, useQuery } from "@tanstack/react-query"

import { apiKeys } from "../../constants/api-keys.ts"
import { ViewerInfo } from "../../types/example-user.ts"
import { getServiceList, webUserInfo } from "./api"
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
		},
	)
}
