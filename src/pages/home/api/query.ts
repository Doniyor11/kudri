import {useQuery} from "@tanstack/react-query"
import {toast} from "react-toastify"

import {apiKeys} from "@/shared/constants/api-keys"

import {getUserGetOrdersApi, getUserGetOrderApi} from "."

export const useUserGetOrdersQuery = (enabled?: boolean) => {
    return useQuery([apiKeys.user_get_orders], () => getUserGetOrdersApi(), {
        enabled: enabled,
        select: (data) => data,
        onError: (error: any) => {
            toast.error(error.message)
        },
    })
}

export const useUserGetOrderQuery = (id: number | undefined) => {
    return useQuery([apiKeys.user_get_orders, id], () => getUserGetOrderApi(id), {
        enabled: !!id,
        select: (data) => data,
        onError: (error: any) => {
            toast.error(error.message)
        },
    })
}
