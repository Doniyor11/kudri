import { useMutation } from "@tanstack/react-query"
import { create } from "zustand"
import { devtools } from "zustand/middleware"

import clientApi from "@/shared/api/base-api.ts"
import { apiKeys } from "@/shared/constants/api-keys.ts"
import { routeHistory } from "@/shared/constants/routes.ts"

export interface InitialState {
	isCommentDrawerOpen: boolean
	userCommentData: number | null
	comment: string
}

export interface FormValue {
	user_tg_id: number
	comment_str: string
	master_id: number
}

interface StoreStatesAndAction extends InitialState {
	handleCloseDrawer: () => void
	handleOpenDrawer: () => void
	setUserCommentData: (data: number) => void
	setCommentValue: (value: string) => void
}

const initialState: InitialState = {
	isCommentDrawerOpen: false,
	userCommentData: null,
	comment: "",
}

export const useCompleteDrawerStore = create<StoreStatesAndAction>()(
	devtools((set) => ({
		...initialState,
		handleOpenDrawer: () => {
			set({ isCommentDrawerOpen: true })
		},
		handleCloseDrawer: () => {
			set({
				isCommentDrawerOpen: false,
				userCommentData: null,
				comment: "",
			})
		},
		setUserCommentData: (data) => {
			set({ userCommentData: data })
		},
		setCommentValue: (val) => {
			set({ comment: val })
		},
	})),
)

const createComment = async (body: FormValue) => {
	const res = await clientApi.post(
		`${apiKeys.create_comment}/?user_tg_id=${body.user_tg_id}&master_id=${body.master_id}&comment_str=${body.comment_str}`,
	)
	return res.data
}

export const useCreateCommentMutation = (masterId: number | null) => {
	const [handleCloseDrawer] = useCompleteDrawerStore((s) => [
		s.handleCloseDrawer,
	])
	return useMutation({
		mutationFn: createComment,
		onSuccess: () => {
			handleCloseDrawer()
			if (masterId) {
				routeHistory.push(`/${masterId}`)
			}
		},
	})
}
