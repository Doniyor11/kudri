import { create } from "zustand"
import { devtools } from "zustand/middleware"

import { IMasterInfoStore, InitialState } from "./types.ts"

const initialState: InitialState = {
	orderValues: {
		order_date: null,
		end_time: null,
		service_id: null,
		start_time: null,
	},
}

export const useMasterInfoStore = create<IMasterInfoStore>()(
	devtools((set) => ({
		...initialState,
		updateOrderValues: ({ key, value }) => {
			set((state) => ({
				orderValues: {
					...state.orderValues,
					[key]: value,
				},
			}))
		},

		clearOrderValues: () => {
			set({ orderValues: initialState.orderValues })
		},
	})),
)
