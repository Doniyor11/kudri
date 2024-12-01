import { TelegramWebApps } from "@/shared/types/declarations"
import { ViewerInfo } from "@/shared/types/example-user.ts"

export interface InitialState {
	userTgInfo: null | TelegramWebApps.WebAppUser
	webAppUser: null | ViewerInfo
}

export interface IViewerStore extends InitialState {
	initTelegram: (mutate: (id: number | undefined) => void) => void
	backButtonEvents: ({ pathname }: { pathname: string }) => void
	getUserInfo: (data: ViewerInfo) => void
}

export interface Service {
	id: number
	service_name: string
	price: number
	time: number
}
