import { Button, Drawer, FileInput, Text, Textarea } from "@mantine/core"
import cx from "clsx"
import dayjs from "dayjs"
import "dayjs/locale/ru"
import { useState } from "react"

import { useAddNoteStore } from "@/features/add-note/model"
import { useChangeNotesQuery } from "@/features/add-note/model/query.ts"
import { FormValues, NoteValues } from "@/features/add-note/model/types.ts"

import { ReactComponent as IconAttach } from "@/shared/assets/images/icon-attach.svg"
import { getValueFromGivenObjectByKey } from "@/shared/libs/utils.ts"
import { useViewerStore } from "@/shared/stores/viewer"
import { InfoCard } from "@/shared/ui/info-card"

import s from "./styles.module.scss"

dayjs.locale("ru")

const initialVal = {
	note_text: "",
	photo_id: "",
}
export const AddNote = () => {
	const [formValues, setFormValues] = useState<NoteValues>(initialVal)

	const [webAppUser] = useViewerStore((s) => [s.webAppUser])
	const [addNote, setAddNote, orderInfo] = useAddNoteStore((s) => [
		s.addNote,
		s.setAddNote,
		s.orderInfo,
	])

	const { mutate, isLoading } = useChangeNotesQuery({
		onSuccess: () => {
			onClose()
		},
	})

	const onClose = () => {
		setAddNote(false)
		setFormValues(initialVal)
	}

	const handleSubmit = () => {
		const payload: FormValues = {
			...formValues,
			master_id: webAppUser?.master_id!,
			user_id: webAppUser?.tg_id!,
		}
		mutate(payload)
	}

	return (
		<>
			<Drawer
				size={"100%"}
				opened={addNote}
				onClose={onClose}
				padding={20}
				withCloseButton={false}
				position={"bottom"}
			>
				<div className={s.content}>
					<div className={s.card}>
						<Text className={s.label} component={"p"}>
							Добавить заметку о:
						</Text>
						<InfoCard
							date={`${
								orderInfo?.date ? dayjs(orderInfo?.date).format("DD-MM") : ""
							}, ${
								orderInfo?.start_time
									? `${orderInfo?.start_time.split(
											":",
									  )[0]}:${orderInfo?.start_time.split(":")[1]}`
									: ""
							}, ${
								orderInfo?.end_time
									? `${orderInfo?.end_time.split(
											":",
									  )[0]}:${orderInfo?.end_time.split(":")[1]}`
									: ""
							}`}
							name={getValueFromGivenObjectByKey(orderInfo, "user_name")}
							price={`${getValueFromGivenObjectByKey(orderInfo, "price")}р`}
							services={getValueFromGivenObjectByKey(orderInfo, "service_name")}
							image={orderInfo?.image || ""}
							tgLink={"#"}
						/>
					</div>
					<div className={s.inputsWrapper}>
						<Text className={cx(s.label, s.input)}>Заметка о Клиенте</Text>
						<Textarea
							placeholder={"Наборный текст"}
							className={s.textarea}
							value={formValues.note_text}
							onChange={(e) => {
								setFormValues({
									...formValues,
									note_text: e.target.value,
								})
							}}
						/>

						<FileInput
							icon={<IconAttach />}
							onChange={(e) => {
								setFormValues({
									...formValues,
									photo_id: e as any,
								})
							}}
							placeholder="Attach file"
							className={s.fileInput}
						/>
					</div>
				</div>
				<Button
					className={s.btn}
					onClick={handleSubmit}
					disabled={!formValues.note_text}
					loading={isLoading}
				>
					Сохранить
				</Button>
			</Drawer>
		</>
	)
}
