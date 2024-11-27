import { Suspense } from "react"

import { Loader } from "@/shared/ui/loader"

import { RoutesViews } from "./routing.tsx"

export const WithRouter = () => () => (
	<Suspense fallback={<Loader />}>
		<RoutesViews />
	</Suspense>
)
