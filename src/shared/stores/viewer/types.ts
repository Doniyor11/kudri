import { TelegramWebApps } from "@/shared/types/declarations"

export interface InitialState {
	userTgInfo: null | TelegramWebApps.WebAppUser
	webAppUser: null
}

export interface IViewerStore extends InitialState {
	initTelegram: () => void
	backButtonEvents: ({
		pathname,
		callBackEvent,
	}: {
		pathname: string
		callBackEvent: () => void
	}) => void
	getUserInfo: (data: unknown) => void
}
