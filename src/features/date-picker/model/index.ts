import { create } from "zustand"
import { devtools } from "zustand/middleware"

import { IDatePickerStore, IInitialState } from "./types"

const initialState: IInitialState = {
	openDrawer: false,
}

export const useDatePickerStore = create<IDatePickerStore>()(
	devtools((set) => ({
		...initialState,
		setOpenDrawer: (e) => {
			set({ openDrawer: e })
		},
	})),
)
