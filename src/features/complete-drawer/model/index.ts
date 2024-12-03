import { create } from "zustand"
import { devtools } from "zustand/middleware"

import { ICompleteDrawerStore, IInitialState } from "./types"

const initialState: IInitialState = {
	completeDrawer: false,
	orderId: null,
}

export const useCompleteDrawerStore = create<ICompleteDrawerStore>()(
	devtools((set) => ({
		...initialState,
		setCompleteDrawer: (e, id) => {
			set({ completeDrawer: e, orderId: id })
		},
	})),
)
