import { create } from "zustand"
import { devtools } from "zustand/middleware"

import { AppPages, routeHistory } from "@/shared/constants/routes.ts"
import { UserRoles } from "@/shared/types/example-user.ts"

import { InitialState, IViewerStore } from "./types.ts"

const initialState: InitialState = {
	userTgInfo: null,
	webAppUser: null,
}
const tg = Telegram.WebApp

const masterLocations: string[] = [
	AppPages.RecordsPage,
	AppPages.EditWorkerPage,
	AppPages.AddRecordPage,
	AppPages.SelectDateForNewRecordPage,
	AppPages.InviteClientPage,
]

export const useViewerStore = create<IViewerStore>()(
	devtools((set) => ({
		...initialState,
		initTelegram: (mutate) => {
			// init telegram
			tg.ready()

			// full screen mode
			// tg.requestFullscreen()

			const user = tg.initDataUnsafe?.user
			if (user) {
				mutate(user.id)
			}
			set({
				userTgInfo: user,
			})
		},
		backButtonEvents: ({ pathname }) => {
			if (pathname === AppPages.RootPage || pathname === AppPages.RecordsPage) {
				tg.BackButton.hide()
			} else {
				tg.BackButton.show()
				tg.BackButton.onClick(() => {
					history.go(-1)
				})
			}
		},
		getUserInfo: (data, pathName) => {
			if (data.role === UserRoles.MASTER) {
				routeHistory.push(AppPages.RecordsPage)
			} else {
				if (masterLocations.includes(pathName)) {
					routeHistory.push(AppPages.RootPage)
				}
			}
			set({ webAppUser: data })
		},
	})),
)
