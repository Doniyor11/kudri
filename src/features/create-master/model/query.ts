import { useMutation } from "@tanstack/react-query"
import { AxiosError } from "axios"
import { toast } from "react-toastify"

import { ResponseError } from "@/shared/types/response-data.ts"

import { createMaster } from "./api.ts"
import { FormValues, UserId } from "./types.ts"

export const useCreateMasterQuery = ({
	onSuccess,
}: {
	onSuccess: () => void
}) => {
	return useMutation((body: UserId & FormValues) => createMaster(body), {
		onSuccess: (data) => {
			onSuccess()
			console.log(data, "data")
		},
		onError: (error) => {
			if (error instanceof AxiosError) {
				const errors = error.response?.data as ResponseError
				errors.detail.forEach((error) => {
					toast.error(error.msg)
				})
			}
		},
	})
}
