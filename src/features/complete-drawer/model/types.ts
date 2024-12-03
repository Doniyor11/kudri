export interface IInitialState {
	completeDrawer: boolean
	orderId: number | null
}

export interface ICompleteDrawerStore extends IInitialState {
	setCompleteDrawer: (completeDrawer: boolean, id: number | null) => void
}
