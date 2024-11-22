import { create } from "zustand"
import { devtools } from "zustand/middleware"

import { ICompleteDrawerStore, IInitialState } from "./types"

const initialState: IInitialState = {
	completeDrawer: false,
}

export const useCompleteDrawerStore = create<ICompleteDrawerStore>()(
	devtools((set) => ({
		...initialState,
		setCompleteDrawer: (e) => {
			set({ completeDrawer: e })
		},
	})),
)
