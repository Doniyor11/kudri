import { create } from "zustand"
import { devtools } from "zustand/middleware"

import { IAddNoteStore, IInitialState } from "./types"

const initialState: IInitialState = {
	addNote: false,
	orderInfo: null,
}

export const useAddNoteStore = create<IAddNoteStore>()(
	devtools((set) => ({
		...initialState,
		setAddNote: (e) => {
			if (!e) {
				set({ orderInfo: null })
			}
			set({ addNote: e })
		},
		setOrderInfo: (orderInfo) => {
			set({ orderInfo })
		},
	})),
)
