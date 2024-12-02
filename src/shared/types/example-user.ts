export interface ViewerInfo {
	master_id: number
	role: UserRoles
	tg_id: number
}

export enum UserRoles {
	MASTER = "master",
	USER = "user",
}
