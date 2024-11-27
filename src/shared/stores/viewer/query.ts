import { useMutation } from "@tanstack/react-query"
import { toast } from "react-toastify"

import { ViewerInfo } from "../../types/example-user.ts"
import { webUserInfo } from "./api"
import { useViewerStore } from "./index.ts"

export const useUserInfoQuery = () => {
	const [getUserInfo] = useViewerStore((s) => [s.getUserInfo])
	return useMutation((id: number | undefined) => webUserInfo(id), {
		onError: (error: any) => {
			toast.error(error.message)
		},
		onSuccess: (data: ViewerInfo) => {
			getUserInfo(data)
		},
	})
}
