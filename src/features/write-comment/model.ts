import { navigate } from "@storybook/addon-links"
import { useMutation } from "@tanstack/react-query"
import { create } from "zustand"
import { devtools } from "zustand/middleware"

import clientApi from "@/shared/api/base-api.ts"
import { apiKeys } from "@/shared/constants/api-keys.ts"
import { routeHistory } from "@/shared/constants/routes.ts"
import { ExistenceComments } from "@/shared/stores/viewer/types.ts"

export interface InitialState {
	isCommentDrawerOpen: boolean
	userCommentData: ExistenceComments | null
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
	setUserCommentData: (data: ExistenceComments) => void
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
			set(initialState)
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
	const res = await clientApi.post<ExistenceComments>(
		`${apiKeys.create_comment}/`,
		body,
	)
	return res.data
}

export const useCreateCommentMutation = () => {
	const [handleCloseDrawer] = useCompleteDrawerStore((s) => [
		s.handleCloseDrawer,
	])
	return useMutation({
		mutationFn: createComment,
		onSuccess: (data) => {
			handleCloseDrawer()
			const masterId = data.master_id

			if (masterId) {
				routeHistory.push(`/${masterId}`)
			}
		},
	})
}
