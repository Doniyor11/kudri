import { create } from "zustand"
import { devtools } from "zustand/middleware"

import { IAddNoteStore, IInitialState } from "./types"

const initialState: IInitialState = {
	orderInfo: null,
}

export const useAddNoteStore = create<IAddNoteStore>()(
	devtools((set) => ({
		...initialState,
		setOrderInfo: (orderInfo) => {
			set({ orderInfo })
		},
	})),
)
