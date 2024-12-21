import { useQuery } from "@tanstack/react-query"

import clientApi from "@/shared/api/base-api.ts"
import { apiKeys } from "@/shared/constants/api-keys.ts"

export const useGetTelegramUserLink = (userTgId?: number) => {
	return useQuery(
		[apiKeys.telegram_link_user, userTgId],
		() => getTelegramUserLink(userTgId!),
		{
			enabled: !!userTgId,
		},
	)
}

export const getTelegramUserLink = async (userTgId: number) => {
	const response = await clientApi.get<{ telegram_link: string }>(
		`${apiKeys.telegram_link_user}/?tg_id=${userTgId}`,
	)
	return response.data
}
