import { create } from "zustand"
import { devtools } from "zustand/middleware"

import { InitialState, IScheduleAppointmentStore } from "./types.ts"

const initialState: InitialState = {
	formValues: {
		last_name: "",
		name: "",
		phone_number: "",
		service_id: null,
		chosen_day: "",
		start_time: "",
	},
}

export const useScheduleAppointmentStore = create<IScheduleAppointmentStore>()(
	devtools((set) => ({
		...initialState,
		setFirstStepValues: (values) => {
			set((state) => ({
				formValues: {
					...state.formValues,
					...values,
				},
			}))
		},
		updateOrderValues: ({ key, value }) => {
			set((state) => ({
				formValues: {
					...state.formValues,
					[key]: value,
				},
			}))
		},
		clearOrderValues: () => {
			set({ formValues: initialState.formValues })
		},
	})),
)
