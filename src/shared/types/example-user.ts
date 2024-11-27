export interface ViewerInfo {
	master_id: null
	role: UserRoles
	tg_id: number
}

export enum UserRoles {
	MASTER = "master",
	USER = "user",
}
