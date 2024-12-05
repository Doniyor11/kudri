import { useMutation, useQuery } from "@tanstack/react-query"

import { useCreateMasterStore } from "@/features/create-master/model"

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
	const [setIsModalOpen] = useCreateMasterStore((s) => [s.setIsModalOpen])
	return useMutation((user_id: number) => createInvoice(user_id), {
		onSuccess: (data) => {
			onSuccess()
			setIsModalOpen(true, data.payment_link)
		},
	})
}
