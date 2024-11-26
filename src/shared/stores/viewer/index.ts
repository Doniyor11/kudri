import { create } from "zustand"
import { devtools } from "zustand/middleware"

import { AppPages } from "@/shared/constants/routes.ts"

import { InitialState, IViewerStore } from "./types.ts"

const initialState: InitialState = {
	userTgInfo: null,
	webAppUser: null,
}
const tg = Telegram.WebApp

export const useViewerStore = create<IViewerStore>()(
	devtools((set) => ({
		...initialState,
		initTelegram: () => {
			// init telegram
			tg.ready()

			// full screen mode
			// tg.requestFullscreen()

			set({
				userTgInfo: tg.initDataUnsafe?.user || null,
			})
		},
		backButtonEvents: ({ pathname, callBackEvent }) => {
			if (pathname === AppPages.RootPage) {
				tg.BackButton.hide()
			} else {
				tg.BackButton.show()
				tg.BackButton.onClick(() => {
					callBackEvent()
				})
			}
		},
		getUserInfo: (data) => {
			console.log(data, "data")
		},
	})),
)
