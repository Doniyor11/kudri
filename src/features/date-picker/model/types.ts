export interface IInitialState {
	openDrawer: boolean
}

export interface IDatePickerStore extends IInitialState {
	setOpenDrawer: (openDrawer: boolean) => void
}
