import { useMutation, useQuery } from "@tanstack/react-query"

import { apiKeys } from "@/shared/constants/api-keys"

import { createInvoice, getMasterList } from "./index.ts"

export const useGetMasterListQuery = (id: number | undefined) => {
	return useQuery([apiKeys.get_masters], () => getMasterList(id), {
		enabled: !!id,
		select: (data) => data.data,
	})
}

export const useCreateInvoiceQuery = ({
	onSuccess,
}: {
	onSuccess: () => void
}) => {
	return useMutation((user_id: number) => createInvoice(user_id), {
		onSuccess: (data) => {
			onSuccess()
			window.open(data.payment_link)
		},
	})
}
