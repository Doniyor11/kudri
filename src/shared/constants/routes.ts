import { createBrowserHistory } from "history"

export enum AppPages {
	RootPage = "/",
	RecordsListPage = "/records-list",
	AddWorkerPage = "/add-worker",
	EditWorkerPage = "/edit-worker",
	RecordsPage = "/records",
	AddRecordPage = "/add-records",
	SelectDateForNewRecordPage = "/select-date-for-new-record",
	InviteClientPage = "/invite-client",
	ChooseDatePage = "/choose-date",
	MasterInfo = "/:id",
	OrderNotes = "/order-notes",
	NotFoundPage = "/404",
	AnyPage = "*",
}

export const routeHistory = createBrowserHistory()
