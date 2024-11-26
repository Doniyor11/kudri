import { createBrowserRouter, Navigate } from "react-router-dom"

import { WrapperRoute } from "@/app/lib/wrapper-route.tsx"

import { AddWorker } from "@/pages/add-worker/ui"
import { DatePicker } from "@/pages/date-picker/ui"
import HomePage from "@/pages/home/ui"
import InviteClient from "@/pages/invite-client/ui"
import MasterInfo from "@/pages/master-info/ui"
import NotFoundPage from "@/pages/not-found"
import Records from "@/pages/records/ui"
import { ScheduleAppointment } from "@/pages/schedule-appointment/ui"
import WorkersList from "@/pages/workers-list"

import { AppPages } from "@/shared/constants/routes"

export const router = createBrowserRouter([
	{
		path: AppPages.RootPage,
		element: <WrapperRoute />,
		children: [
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
				path: AppPages.ChooseDatePage,
				element: <DatePicker />,
			},
			{
				index: true,
				path: AppPages.RecordsListPage,
				element: <WorkersList />,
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
				path: AppPages.AddRecordPage,
				element: <ScheduleAppointment />,
			},
			{
				path: AppPages.InviteClientPage,
				element: <InviteClient />,
			},
		],
	},
	{
		path: AppPages.NotFoundPage,
		element: <NotFoundPage />,
	},
	{
		path: AppPages.AnyPage,
		element: <Navigate replace to={AppPages.NotFoundPage} />,
	},
])
