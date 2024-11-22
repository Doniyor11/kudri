import { create } from "zustand"
import { devtools } from "zustand/middleware"

import { IAddNoteStore, IInitialState } from "./types"

const initialState: IInitialState = {
	addNote: false,
}

export const useAddNoteStore = create<IAddNoteStore>()(
	devtools((set) => ({
		...initialState,
		setAddNote: (e) => {
			set({ addNote: e })
		},
	})),
)
