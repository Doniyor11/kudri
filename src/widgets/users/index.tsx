import { Outlet } from "react-router-dom"
import { useTelegram } from "@/shared/hooks/useTelegram.ts"
import { useEffect } from "react"

export const Users = () => {
	const {tg,user,queryId} = useTelegram();

	console.log(tg,'tggggg',user,'useruseruseruseruseruser')

	useEffect(() => {
		tg.ready();
	}, [])

	return <Outlet />
}
