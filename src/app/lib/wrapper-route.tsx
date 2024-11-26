import { useEffect } from "react"
import { Outlet, useLocation, useNavigate } from "react-router-dom"

import { useViewerStore } from "@/shared/stores/viewer"

export const WrapperRoute = () => {
	const navigate = useNavigate()
	const { pathname } = useLocation()

	const [initTelegram, backButtonEvents] = useViewerStore((s) => [
		s.initTelegram,
		s.backButtonEvents,
	])

	useEffect(() => {
		initTelegram()
	}, [])

	useEffect(() => {
		backButtonEvents({
			pathname,
			callBackEvent: () => {
				navigate(-1)
			},
		})
	}, [pathname])

	return <Outlet />
}
