import { MastersOrders } from "@/pages/records/model/types.ts"

export interface IInitialState {
	addNote: boolean
	orderInfo: MastersOrders | null
}

export interface IAddNoteStore extends IInitialState {
	setAddNote: (addNote: boolean) => void
	setOrderInfo: (item: MastersOrders) => void
}

export interface NoteValues {
	note_text: string
	photo_id: string
}

export interface FormValues extends NoteValues {
	master_id: number
	user_id: number
}
