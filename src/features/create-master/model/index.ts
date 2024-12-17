import Cookies from "js-cookie"
import { create } from "zustand"
import { devtools } from "zustand/middleware"

import { localEnv } from "@/shared/constants/env.ts"

import { ICreateMasterStore, IInitialState } from "./types.ts"

export const experience = [
	{ value: "1", label: "1 год" },
	{ value: "2", label: "2 года" },
	{ value: "3", label: "3 года" },
	{ value: "4", label: "4 года" },
	{ value: "5", label: "5 лет" },
	{ value: "6", label: "6 лет" },
	{ value: "7", label: "7 лет" },
	{ value: "8", label: "8 лет" },
	{ value: "9", label: "9 лет" },
	{ value: "10", label: "10 лет" },
]

export const validationStr = (value: string) =>
	value?.toString()?.length ? null : "Это поле обязательное"

const initialState: IInitialState = {
	formValues: (Cookies.get(localEnv.CREATE_MASTER_FORM_VALUES) ||
		{}) as IInitialState["formValues"],
	serviceList: (Cookies.get(localEnv.CREATE_MASTER_FORM_VALUES) ||
		[]) as IInitialState["serviceList"],
}

export const useCreateMasterStore = create<ICreateMasterStore>()(
	devtools((set) => ({
		...initialState,
		setFormValues: (values) => {
			Cookies.set(localEnv.CREATE_MASTER_FORM_VALUES, JSON.stringify(values))
			set({ formValues: values })
		},
		setServiceList: (values) => {
			const serviceList = (Cookies.get(localEnv.CREATE_MASTER_FORM_VALUES) ||
				[]) as IInitialState["serviceList"]

			const newServiceList = [...serviceList, values]

			Cookies.set(
				localEnv.CREATE_MASTER_SERVICE_LIST,
				JSON.stringify(newServiceList),
			)

			set({ serviceList: newServiceList })
		},
		removeService: (serviceName) => {
			const serviceList = (Cookies.get(localEnv.CREATE_MASTER_FORM_VALUES) ||
				[]) as IInitialState["serviceList"]

			const newServiceList = serviceList.filter(
				(service) => service.service_name !== serviceName,
			)

			Cookies.set(
				localEnv.CREATE_MASTER_SERVICE_LIST,
				JSON.stringify(newServiceList),
			)

			set({ serviceList: newServiceList })
		},
		removeFieldFromStorage: (field) => {
			Cookies.remove(field)
			set(initialState)
		},
	})),
)
