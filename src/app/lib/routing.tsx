import { lazy, useLayoutEffect, useState } from "react"
import { Navigate, Route, Router, Routes } from "react-router-dom"

import { AppPages, routeHistory } from "@/shared/constants/routes"

import { WrapperRoute } from "./wrapper-route"

const HomePage = lazy(() => import("@/pages/home"))
const MasterInfo = lazy(() => import("@/pages/master-info/ui/detail"))
const DatePicker = lazy(() => import("@/pages/master-info/ui/date-picker"))
const AddWorker = lazy(() => import("@/pages/add-worker"))
const EditWorker = lazy(() => import("@/pages/create-master"))
const ScheduleAppointment = lazy(() => import("@/pages/schedule-appointment"))
const SelectDateForNewRecordPage = lazy(
	() => import("@/pages/schedule-appointment/ui/date-picker"),
)
const Records = lazy(() => import("@/pages/records"))
const NotFoundPage = lazy(() => import("@/pages/not-found"))
const InviteClient = lazy(() => import("@/pages/invite-client"))
const AddNote = lazy(() => import("@/features/add-note"))

const routesView = [
	{
		index: true,
		path: AppPages.RootPage,
		element: <HomePage />,
	},
	{
		path: AppPages.MasterInfo,
		element: <MasterInfo />,
	},
	{
		path: `${AppPages.ChooseDatePage}/:id`,
		element: <DatePicker />,
	},
	{
		path: AppPages.AddWorkerPage,
		element: <AddWorker />,
	},
	{
		path: AppPages.RecordsPage,
		element: <Records />,
	},
	{
		path: AppPages.EditWorkerPage,
		element: <EditWorker />,
	},
	{
		path: AppPages.OrderNotes,
		element: <AddNote />,
	},
	{
		path: AppPages.AddRecordPage,
		element: <ScheduleAppointment />,
	},
	{
		path: AppPages.SelectDateForNewRecordPage,
		element: <SelectDateForNewRecordPage />,
	},
	{
		path: AppPages.InviteClientPage,
		element: <InviteClient />,
	},
	{
		path: AppPages.NotFoundPage,
		element: <NotFoundPage />,
	},
	{
		path: AppPages.AnyPage,
		element: <Navigate replace to={AppPages.NotFoundPage} />,
	},
]

interface ChildrenProp {
	children: React.ReactNode
}

const CustomRouter = ({ children }: ChildrenProp) => {
	const [state, setState] = useState({
		action: routeHistory.action,
		location: routeHistory.location,
	})

	useLayoutEffect(() => routeHistory.listen(setState), [])

	return (
		<Router
			location={state.location}
			navigationType={state.action}
			navigator={routeHistory}
		>
			{children}
		</Router>
	)
}

export const RoutesViews = () => {
	return (
		<CustomRouter>
			<Routes>
				<Route path={AppPages.RootPage} element={<WrapperRoute />}>
					{routesView.map((route, index) => (
						<Route key={index} path={route.path} element={route.element} />
					))}
				</Route>
			</Routes>
		</CustomRouter>
	)
}
