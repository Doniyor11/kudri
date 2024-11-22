export interface IInitialState {
	addNote: boolean
}

export interface IAddNoteStore extends IInitialState {
	setAddNote: (addNote: boolean) => void
}
