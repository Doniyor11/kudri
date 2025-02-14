import { useMutation, useQuery } from "@tanstack/react-query"
import { useLocation } from "react-router-dom"

import { useCompleteDrawerStore } from "@/features/write-comment/model.ts"

import { AppPages } from "@/shared/constants/routes.ts"

import { apiKeys } from "../../constants/api-keys.ts"
import { ViewerInfo } from "../../types/example-user.ts"
import {
	checkCommentsExist,
	getMasterCurrency,
	getServiceList,
	webUserInfo,
} from "./api"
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

export const useCheckCommentsExist = (tg_id: number | undefined) => {
	const [handleOpenDrawer, setUserCommentData] = useCompleteDrawerStore((s) => [
		s.handleOpenDrawer,
		s.setUserCommentData,
	])
	const location = useLocation()

	return useQuery(
		[apiKeys.check_comments_exist],
		() => checkCommentsExist(tg_id),
		{
			enabled: !!tg_id,
			onSuccess: (data) => {
				if (
					data &&
					typeof data === "number" &&
					location.pathname === AppPages.RootPage
				) {
					handleOpenDrawer()
					setUserCommentData(data)
				}
			},
		},
	)
}
