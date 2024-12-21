import { Button, FileInput, Text, Textarea } from "@mantine/core"
import cx from "clsx"
import dayjs from "dayjs"
import "dayjs/locale/ru"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

import { useAddNoteStore } from "@/features/add-note/model"
import { useChangeNotesQuery } from "@/features/add-note/model/query.ts"
import { FormValues, NoteValues } from "@/features/add-note/model/types.ts"

import { ReactComponent as IconAttach } from "@/shared/assets/images/icon-attach.svg"
import { AppPages } from "@/shared/constants/routes.ts"
import { getValueFromGivenObjectByKey } from "@/shared/libs/utils.ts"
import { useViewerStore } from "@/shared/stores/viewer"
import { InfoCard } from "@/shared/ui/info-card"

import s from "./styles.module.scss"

dayjs.locale("ru")

const initialVal = {
	note_text: "",
	photo: "",
}
export const AddNote = () => {
	const navigate = useNavigate()
	const [formValues, setFormValues] = useState<NoteValues>(initialVal)

	const [webAppUser] = useViewerStore((s) => [s.webAppUser])
	const [orderInfo] = useAddNoteStore((s) => [s.orderInfo])

	useEffect(() => {
		if (!orderInfo) {
			onClose()
		}
	}, [orderInfo])

	const { mutate, isLoading } = useChangeNotesQuery({
		onSuccess: () => {
			onClose()
		},
	})

	const onClose = () => {
		setFormValues(initialVal)
		navigate(AppPages.RecordsPage)
	}

	const handleSubmit = () => {
		if (!webAppUser?.master_id || !orderInfo?.user_id) return
		const payload: FormValues = {
			...formValues,
			master_id: webAppUser?.master_id,
			user_id: orderInfo?.user_id,
		}
		mutate(payload)
	}

	return (
		<div className={"container"}>
			<div className={s.content}>
				<div className={s.card}>
					<Text className={s.label} component={"p"}>
						Добавить заметку о:
					</Text>
					<InfoCard
						day={orderInfo?.date}
						start_time={orderInfo?.start_time}
						name={getValueFromGivenObjectByKey(orderInfo, "user_name")}
						price={getValueFromGivenObjectByKey(orderInfo, "price")}
						services={getValueFromGivenObjectByKey(orderInfo, "service_name")}
						image={orderInfo?.image || ""}
						tgId={orderInfo?.tg_id}
					/>
				</div>
				<div className={s.inputsWrapper}>
					<Text className={cx(s.label, s.input)}>Заметка о Клиенте</Text>
					<Textarea
						placeholder={"Набранные текст"}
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
								photo: e as any,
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
				disabled={!formValues.note_text || !orderInfo?.user_id}
				loading={isLoading}
			>
				Сохранить
			</Button>
		</div>
	)
}
