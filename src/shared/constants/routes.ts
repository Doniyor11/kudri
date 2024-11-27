import { createBrowserHistory } from "history"

export enum AppPages {
	RootPage = "/",
	RecordsListPage = "/records-list",
	AddWorkerPage = "/add-worker",
	RecordsPage = "/records",
	AddRecordPage = "/add-records",
	InviteClientPage = "/invite-client",
	ChooseDatePage = "/choose-date",
	MasterInfo = "/:id",
	NotFoundPage = "/404",
	AnyPage = "*",
}

export const routeHistory = createBrowserHistory()
