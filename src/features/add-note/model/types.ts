import { MastersOrders } from "@/pages/records/model/types.ts"

export interface IInitialState {
	orderInfo: MastersOrders | null
}

export interface IAddNoteStore extends IInitialState {
	setOrderInfo: (item: MastersOrders) => void
}

export interface NoteValues {
	note_text: string
	photo: string
}

export interface FormValues extends NoteValues {
	master_id: number
	user_id: number
}
