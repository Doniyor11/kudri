import { create } from "zustand"
import { devtools } from "zustand/middleware"

import { ICreateMasterStore, IInitialState } from "./types.ts"

const initialState: IInitialState = {
	isModalOpen: false,
	paymentLink: "",
}

export const useCreateMasterStore = create<ICreateMasterStore>()(
	devtools((set) => ({
		...initialState,

		setIsModalOpen: (isOpen, url) => {
			set({ isModalOpen: isOpen, paymentLink: url })
		},
	})),
)
