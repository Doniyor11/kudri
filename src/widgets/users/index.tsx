import { useEffect } from "react"
import { Outlet, useLocation, useNavigate } from "react-router-dom"

import { AppPages } from "@/shared/constants/routes.ts"
import { useTelegram } from "@/shared/hooks/useTelegram.ts"

export const Users = () => {
	const navigate = useNavigate()

	const { pathname } = useLocation()

	const { tg, user } = useTelegram()

	console.log(tg, "tggggg", user, "useruseruseruseruseruser")

	useEffect(() => {
		tg.ready()
	}, [])

	useEffect(() => {
		if (pathname === AppPages.RootPage) {
			tg.BackButton.hide()
		} else {
			tg.BackButton.show()
			tg.BackButton.onClick(() => {
				navigate(-1)
			})
		}
	}, [pathname])

	// return <Outlet />
	return <div>dfgfdg</div>
}
