import { useEffect } from "react"
import { Outlet, useLocation } from "react-router-dom"

import { useViewerStore } from "@/shared/stores/viewer"
import { useUserInfoQuery } from "@/shared/stores/viewer/query.ts"

export const WrapperRoute = () => {
	const { pathname } = useLocation()

	const { mutate } = useUserInfoQuery()

	const [initTelegram, backButtonEvents] = useViewerStore((s) => [
		s.initTelegram,
		s.backButtonEvents,
	])

	useEffect(() => {
		initTelegram(mutate)
	}, [])

	useEffect(() => {
		backButtonEvents({
			pathname,
		})
	}, [pathname])

	return <Outlet />
}
