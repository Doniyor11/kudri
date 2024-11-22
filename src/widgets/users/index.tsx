import { Outlet } from "react-router-dom"
import { useTelegram } from "@/shared/hooks/useTelegram.ts"
import { useEffect } from "react"

export const Users = () => {
	const {tg,user,tgInit} = useTelegram();

	console.log(tg,'tggggg',user,'useruseruseruseruseruser')

	useEffect(() => {
		tgInit();
	}, [])

	return <Outlet />
}
