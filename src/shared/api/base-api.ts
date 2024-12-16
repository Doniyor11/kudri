import axios, {
	AxiosError,
	AxiosResponse,
	InternalAxiosRequestConfig,
} from "axios"
import { toast } from "react-toastify"

import { AppPages, routeHistory } from "@/shared/constants/routes.ts"

import { EnvKeys } from "../constants/env.ts"
import { IResponseData, ResponseError } from "../types/response-data.ts"

const clientApi = axios.create({
	baseURL: EnvKeys.VITE_HOST,
})

clientApi.interceptors.request.use(
	<T>(config: InternalAxiosRequestConfig<IResponseData<T>>) => {
		return config
	},
)

clientApi.interceptors.response.use(
	<T>(response: AxiosResponse<IResponseData<T>>) => {
		// Do something with response data
		return response
	},
	(err) => {
		if (err instanceof AxiosError) {
			const errors = err.response?.data as ResponseError
			const method = err?.config?.method?.toLowerCase()
			const notFoundMessage = "404: User not found"
			const notFoundMessageSecond = "An error occurred: 404: User not found"
			if (
				errors &&
				(errors.detail === notFoundMessage ||
					errors.detail === notFoundMessageSecond)
			) {
				if (routeHistory.location.pathname !== AppPages.RootPage) {
					routeHistory.push(AppPages.RootPage)
				}
				return Promise.reject(err)
			}
			if (method === "post" || method === "put" || method === "delete") {
				if (errors && Array.isArray(errors.detail)) {
					errors.detail.forEach((error) => {
						toast.error(error.msg)
					})
				} else if (errors && !Array.isArray(errors.detail)) {
					toast.error(errors.detail as string)
				} else {
					toast.error(err.message)
				}
			}
		}
		return Promise.reject(err)
	},
)

export default clientApi
