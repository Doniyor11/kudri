import axios, {
	AxiosError,
	AxiosResponse,
	InternalAxiosRequestConfig,
} from "axios"
import { toast } from "react-toastify"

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
		return Promise.reject(err)
	},
)

export default clientApi
