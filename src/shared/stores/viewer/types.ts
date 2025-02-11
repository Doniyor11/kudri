import { TelegramWebApps } from "@/shared/types/declarations"
import { ViewerInfo } from "@/shared/types/example-user.ts"

export interface InitialState {
	userTgInfo: TelegramWebApps.WebAppUser | null
	webAppUser: ViewerInfo | null
}

export interface IViewerStore extends InitialState {
	initTelegram: (mutate: (id: number | undefined) => void) => void
	backButtonEvents: ({ pathname }: { pathname: string }) => void
	getUserInfo: (data: ViewerInfo, pathName: string) => void
}

export interface Service {
	id: number
	service_name: string
	price: number
	time: number
}

export interface ExistenceComments {
	master_id: number
	image: string | null
	full_name: string
	date: Date | null
}

export interface NotFoundUser {
	detail: string
}

export type ResCheckCommentsExist = ExistenceComments | NotFoundUser | null
