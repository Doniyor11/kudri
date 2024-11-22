export interface IInitialState {
	completeDrawer: boolean
}

export interface ICompleteDrawerStore extends IInitialState {
	setCompleteDrawer: (completeDrawer: boolean) => void
}
